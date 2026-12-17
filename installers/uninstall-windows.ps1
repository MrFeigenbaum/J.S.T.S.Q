param(
  [switch]$NoPause
)

$ErrorActionPreference = 'SilentlyContinue'
$InstallDir = Join-Path $env:LOCALAPPDATA 'JSTSQ-Extension'
$TaskName = 'JSTSQ-AutoUpdate'

try {
  Unregister-ScheduledTask -TaskName $TaskName -Confirm:$false -ErrorAction Stop
  Write-Host "[REMOVED] Scheduled task: $TaskName" -ForegroundColor Green
} catch {
  schtasks /Delete /TN $TaskName /F > $null 2>&1
  if ($LASTEXITCODE -eq 0) {
    Write-Host "[REMOVED] Scheduled task: $TaskName" -ForegroundColor Green
  } else {
    Write-Host "[INFO] Scheduled task '$TaskName' was not present." -ForegroundColor Gray
  }
}

if (Test-Path -LiteralPath $InstallDir) {
  Remove-Item -LiteralPath $InstallDir -Recurse -Force
  Write-Host "[REMOVED] Folder: $InstallDir" -ForegroundColor Green
} else {
  Write-Host "[INFO] Folder '$InstallDir' was not present." -ForegroundColor Gray
}

Write-Host ''
Write-Host 'J.S.T.S.Q auto-updater and local extension folder removed.' -ForegroundColor Green
Write-Host 'If J.S.T.S.Q is still listed in chrome://extensions, click Remove there.'
if (-not $NoPause) {
  Write-Host ''
  Read-Host 'Press Enter to close'
}
