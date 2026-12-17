param(
  [string]$Issuer = $env:AMO_JWT_ISSUER,
  [string]$Secret = $env:AMO_JWT_SECRET
)

$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
Set-Location -LiteralPath $Root

if (-not $Issuer -or -not $Secret) {
  Write-Host '[sign-firefox] Mozilla AMO API credentials not found.' -ForegroundColor Yellow
  Write-Host 'To sign updates/jstsq-firefox.xpi for standard Release Firefox (free Unlisted signing):' -ForegroundColor Cyan
  Write-Host '  1. Create free API keys at: https://addons.mozilla.org/developers/addon/api/key/'
  Write-Host '  2. Set environment variables in PowerShell before releasing:'
  Write-Host '       $env:AMO_JWT_ISSUER = "user:123456:789"'
  Write-Host '       $env:AMO_JWT_SECRET = "your-amo-secret"'
  Write-Host '  3. Run: .\scripts\sign-firefox.ps1  (or .\release.ps1 -SignFirefox)'
  exit 1
}

if (-not (Test-Path -LiteralPath (Join-Path $Root 'dist\firefox\manifest.json'))) {
  Write-Host '[sign-firefox] Staging dist/firefox via build-browsers.mjs...' -ForegroundColor Cyan
  node (Join-Path $Root 'scripts\build-browsers.mjs') --firefox-only
  if ($LASTEXITCODE -ne 0) {
    throw 'build-browsers.mjs --firefox-only failed.'
  }
}

$amoOutDir = Join-Path $Root '.build-tmp\amo'
if (Test-Path -LiteralPath $amoOutDir) {
  Remove-Item -LiteralPath $amoOutDir -Recurse -Force
}
New-Item -ItemType Directory -Path $amoOutDir -Force | Out-Null

try {
  Write-Host '[sign-firefox] Submitting dist/firefox to Mozilla AMO (channel: unlisted)...' -ForegroundColor Cyan
  npx --yes web-ext sign `
    --channel=unlisted `
    --source-dir (Join-Path $Root 'dist\firefox') `
    --artifacts-dir $amoOutDir `
    --api-key $Issuer `
    --api-secret $Secret

  if ($LASTEXITCODE -ne 0) {
    throw "web-ext sign failed with exit code $LASTEXITCODE"
  }

  $signedXpi = Get-ChildItem -LiteralPath $amoOutDir -Filter '*.xpi' | Select-Object -First 1
  if (-not $signedXpi) {
    throw 'web-ext sign completed but no .xpi artifact was produced.'
  }

  $targetXpi = Join-Path $Root 'updates\jstsq-firefox.xpi'
  Copy-Item -LiteralPath $signedXpi.FullName -Destination $targetXpi -Force
  Write-Host "[sign-firefox] Signed XPI updated at updates/jstsq-firefox.xpi ($($signedXpi.Name))" -ForegroundColor Green
}
finally {
  if (Test-Path -LiteralPath $amoOutDir) {
    Remove-Item -LiteralPath $amoOutDir -Recurse -Force
  }
}
