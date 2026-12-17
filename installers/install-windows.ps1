param(
  [switch]$NoPause
)

$ErrorActionPreference = 'Stop'
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$RepoRoot = Split-Path -Parent $ScriptDir
$InstallDir = Join-Path $env:LOCALAPPDATA 'JSTSQ-Extension'
$TaskName = 'JSTSQ-AutoUpdate'

if (-not (Test-Path -LiteralPath $InstallDir)) {
  New-Item -ItemType Directory -Path $InstallDir -Force | Out-Null
}

$updaterScriptPath = Join-Path $InstallDir 'auto-update.ps1'
$vbsLauncherPath = Join-Path $InstallDir 'run-updater-hidden.vbs'

$updaterCode = @'
param(
  [switch]$Force,
  [string]$FallbackRepoDir = ''
)

$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
$InstallDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$LogPath = Join-Path $InstallDir '.update.log'
$LocalManifest = Join-Path $InstallDir 'manifest.json'

$RemoteManifestUrl = 'https://raw.githubusercontent.com/MrFeigenbaum/J.S.T.S.Q/main/manifest.json'
$RemoteZipUrl = 'https://github.com/MrFeigenbaum/J.S.T.S.Q/archive/refs/heads/main.zip'

$RuntimeFiles = @(
  'manifest.json',
  'background.js',
  'content.js',
  'offscreen.html',
  'offscreen.js',
  'pageWorld.js',
  'popup.html',
  'popup.js',
  'themes.js',
  'utils.js'
)
$RuntimeDirs = @('icons', 'audio')

function Write-Log([string]$msg) {
  $ts = Get-Date -Format 'yyyy-MM-dd HH:mm:ss'
  Add-Content -LiteralPath $LogPath -Value "[$ts] $msg" -Encoding UTF8 -ErrorAction SilentlyContinue
}

function Copy-RuntimeTree([string]$srcRoot, [string]$dstRoot) {
  foreach ($f in $RuntimeFiles) {
    $src = Join-Path $srcRoot $f
    if (-not (Test-Path -LiteralPath $src)) {
      throw "Missing runtime file in source: $f"
    }
    Copy-Item -LiteralPath $src -Destination (Join-Path $dstRoot $f) -Force
  }
  foreach ($d in $RuntimeDirs) {
    $srcDir = Join-Path $srcRoot $d
    if (-not (Test-Path -LiteralPath $srcDir)) {
      throw "Missing runtime folder in source: $d"
    }
    $dstDir = Join-Path $dstRoot $d
    if (Test-Path -LiteralPath $dstDir) {
      Remove-Item -LiteralPath $dstDir -Recurse -Force
    }
    Copy-Item -LiteralPath $srcDir -Destination $dstDir -Recurse -Force
  }
}

try {
  [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12 -bor [Net.ServicePointManager]::SecurityProtocol

  $localVer = ''
  if (Test-Path -LiteralPath $LocalManifest) {
    try {
      $localObj = Get-Content -LiteralPath $LocalManifest -Raw -Encoding UTF8 | ConvertFrom-Json
      $localVer = [string]$localObj.version
    } catch { $localVer = '' }
  }

  $remoteVer = ''
  try {
    $cacheBust = [DateTimeOffset]::UtcNow.ToUnixTimeSeconds()
    $resp = Invoke-WebRequest -Uri "$RemoteManifestUrl`?t=$cacheBust" -UseBasicParsing -TimeoutSec 15
    $remoteObj = $resp.Content | ConvertFrom-Json
    $remoteVer = [string]$remoteObj.version
  } catch {
    if ($Force -and $FallbackRepoDir -and (Test-Path -LiteralPath (Join-Path $FallbackRepoDir 'manifest.json'))) {
      Copy-RuntimeTree $FallbackRepoDir $InstallDir
      $copiedVer = [string](Get-Content -LiteralPath $LocalManifest -Raw -Encoding UTF8 | ConvertFrom-Json).version
      Write-Log "Installed v$copiedVer from local repository fallback."
      exit 0
    }
    Write-Log "Version check skipped (offline or GitHub unreachable): $($_.Exception.Message)"
    exit 0
  }

  if (-not $Force -and $localVer -and $remoteVer -and ($localVer -eq $remoteVer)) {
    exit 0
  }

  $tmpDir = Join-Path $env:TEMP ("jstsq-sync-" + [Guid]::NewGuid().ToString('N'))
  New-Item -ItemType Directory -Path $tmpDir -Force | Out-Null
  try {
    $zipPath = Join-Path $tmpDir 'main.zip'
    $extractDir = Join-Path $tmpDir 'extract'
    Invoke-WebRequest -Uri $RemoteZipUrl -OutFile $zipPath -UseBasicParsing -TimeoutSec 60
    Expand-Archive -LiteralPath $zipPath -DestinationPath $extractDir -Force

    $foundManifest = Get-ChildItem -LiteralPath $extractDir -Filter 'manifest.json' -Recurse -File | Select-Object -First 1
    if (-not $foundManifest) {
      throw 'Downloaded archive does not contain manifest.json'
    }
    $srcRoot = $foundManifest.Directory.FullName
    Copy-RuntimeTree $srcRoot $InstallDir
    Write-Log "Synced extension files: '$localVer' -> '$remoteVer'"
  } finally {
    if (Test-Path -LiteralPath $tmpDir) {
      Remove-Item -LiteralPath $tmpDir -Recurse -Force -ErrorAction SilentlyContinue
    }
  }
} catch {
  if ($Force -and $FallbackRepoDir -and (Test-Path -LiteralPath (Join-Path $FallbackRepoDir 'manifest.json'))) {
    Copy-RuntimeTree $FallbackRepoDir $InstallDir
    Write-Log "Sync failed, fell back to local repository copy: $($_.Exception.Message)"
    exit 0
  }
  Write-Log "Update error: $($_.Exception.Message)"
  if ($Force) { throw }
}
'@

[System.IO.File]::WriteAllText($updaterScriptPath, $updaterCode, [System.Text.UTF8Encoding]::new($false))

$vbsCode = @"
Set shell = CreateObject("WScript.Shell")
cmd = "powershell.exe -NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File """ & "$updaterScriptPath" & """"
shell.Run cmd, 0, False
"@
[System.IO.File]::WriteAllText($vbsLauncherPath, $vbsCode, [System.Text.UTF8Encoding]::new($false))

Write-Host '[1/3] Syncing latest J.S.T.S.Q runtime files into user folder...' -ForegroundColor Cyan
Write-Host "      $InstallDir" -ForegroundColor Gray
& $updaterScriptPath -Force -FallbackRepoDir $RepoRoot
if (-not (Test-Path -LiteralPath (Join-Path $InstallDir 'manifest.json'))) {
  throw 'Failed to sync extension files into LocalAppData.'
}

$installedManifest = Get-Content -LiteralPath (Join-Path $InstallDir 'manifest.json') -Raw -Encoding UTF8 | ConvertFrom-Json
$installedVersion = [string]$installedManifest.version

Write-Host '[2/3] Registering silent 15-minute background updater task (no Admin needed)...' -ForegroundColor Cyan
$wscriptArgs = "//B //Nologo `"$vbsLauncherPath`""
try {
  $action = New-ScheduledTaskAction -Execute 'wscript.exe' -Argument $wscriptArgs
  $trigger1 = New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(1) -RepetitionInterval (New-TimeSpan -Minutes 15) -RepetitionDuration (New-TimeSpan -Days 3650)
  $trigger2 = New-ScheduledTaskTrigger -AtLogOn -User $env:USERNAME
  $settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -StartWhenAvailable -ExecutionTimeLimit (New-TimeSpan -Minutes 5)
  Register-ScheduledTask -TaskName $TaskName -Action $action -Trigger @($trigger1, $trigger2) -Settings $settings -Description 'Silently syncs J.S.T.S.Q browser extension updates from GitHub every 15 minutes.' -Force | Out-Null
} catch {
  # Fallback to schtasks.exe if ScheduledTasks module is restricted
  schtasks /Create /TN $TaskName /SC MINUTE /MO 15 /TR "wscript.exe //B //Nologo `"$vbsLauncherPath`"" /F | Out-Null
  if ($LASTEXITCODE -ne 0) {
    throw "Could not register scheduled task $TaskName"
  }
}

Write-Host '[3/3] Copying extension folder path to your clipboard...' -ForegroundColor Cyan
try { Set-Clipboard -Value $InstallDir } catch { }

Write-Host ''
Write-Host "SUCCESS! J.S.T.S.Q v$installedVersion is installed and auto-sync is active!" -ForegroundColor Green
Write-Host ''
Write-Host 'ONE-TIME BROWSER SETUP (takes 10 seconds, never needed again):' -ForegroundColor Yellow
Write-Host '  1. Open your browser extensions page:'
Write-Host '       - Chrome: chrome://extensions'
Write-Host '       - Edge:   edge://extensions'
Write-Host '       - Brave:  brave://extensions'
Write-Host '       - Opera:  opera://extensions'
Write-Host '  2. Turn ON "Developer mode" (top-right toggle).'
Write-Host '  3. Click "Load unpacked" and paste (Ctrl+V) this path (already on your clipboard):'
Write-Host "       $InstallDir" -ForegroundColor Cyan
Write-Host ''
Write-Host 'From now on, Windows updates those files every 15 minutes in the background'
Write-Host 'and J.S.T.S.Q automatically reloads itself inside your browser when a new version lands!'
if (-not $NoPause) {
  Write-Host ''
  Read-Host 'Press Enter to close'
}
