param(
  [ValidateSet('patch', 'minor', 'major', 'none')]
  [string]$Bump = 'patch',
  [string]$Message = '',
  [switch]$SignFirefox,
  [switch]$NoPush
)

$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location -LiteralPath $Root

$jsFiles = @(
  'background.js',
  'content.js',
  'offscreen.js',
  'pageWorld.js',
  'popup.js',
  'themes.js',
  'utils.js',
  'scripts\pack-crx.mjs',
  'scripts\build-browsers.mjs'
)
Write-Host '[release] Checking JS syntax...' -ForegroundColor Cyan
foreach ($f in $jsFiles) {
  node --check $f
  if ($LASTEXITCODE -ne 0) {
    throw "Syntax check failed for $f"
  }
}

$manifestPath = Join-Path $Root 'manifest.json'
$manifestRaw = Get-Content -LiteralPath $manifestPath -Raw -Encoding UTF8
$manifestObj = $manifestRaw | ConvertFrom-Json
$oldVersion = [string]$manifestObj.version
$newVersion = $oldVersion

if ($Bump -ne 'none') {
  $parts = $oldVersion.Split('.')
  if ($parts.Count -lt 3) {
    throw "Expected semantic version (e.g. 2.0.0) in manifest.json, found: $oldVersion"
  }
  $major = [int]$parts[0]
  $minor = [int]$parts[1]
  $patch = [int]$parts[2]

  switch ($Bump) {
    'major' { $major++; $minor = 0; $patch = 0 }
    'minor' { $minor++; $patch = 0 }
    'patch' { $patch++ }
  }
  $newVersion = "$major.$minor.$patch"
  $updatedManifest = [regex]::Replace($manifestRaw, '("version"\s*:\s*")[^"]+(")', "`${1}$newVersion`$2", 1)
  [System.IO.File]::WriteAllText($manifestPath, $updatedManifest, [System.Text.UTF8Encoding]::new($false))
  Write-Host "[release] Bumped version: $oldVersion -> $newVersion" -ForegroundColor Green
} else {
  Write-Host "[release] Keeping version: $newVersion" -ForegroundColor Yellow
}

Write-Host '[release] Packing signed CRX3 & generating updates/update.xml...' -ForegroundColor Cyan
node (Join-Path $Root 'scripts\pack-crx.mjs')
if ($LASTEXITCODE -ne 0) {
  throw 'pack-crx.mjs failed.'
}

Write-Host '[release] Building Firefox (.xpi + firefox-updates.json) and Safari staging targets...' -ForegroundColor Cyan
node (Join-Path $Root 'scripts\build-browsers.mjs')
if ($LASTEXITCODE -ne 0) {
  throw 'build-browsers.mjs failed.'
}

$hasAmoCreds = [bool]($env:AMO_JWT_ISSUER -and $env:AMO_JWT_SECRET)
if ($SignFirefox -or $hasAmoCreds) {
  Write-Host '[release] Signing Firefox XPI via Mozilla AMO (Unlisted)...' -ForegroundColor Cyan
  & (Join-Path $Root 'scripts\sign-firefox.ps1')
  if ($LASTEXITCODE -ne 0) {
    throw 'sign-firefox.ps1 failed.'
  }
} else {
  Write-Host '[release] AMO credentials not set - packed unsigned updates/jstsq-firefox.xpi (use -SignFirefox for Release Firefox).' -ForegroundColor Yellow
}

git check-ignore -q 'signing-key.pem'
if ($LASTEXITCODE -ne 0) {
  throw 'SAFETY ABORT: signing-key.pem is NOT gitignored!'
}

git check-ignore -q 'dist/'
if ($LASTEXITCODE -ne 0) {
  throw 'SAFETY ABORT: dist/ is NOT gitignored!'
}

$commitMsg = if ($Message) { $Message } else { "Release v$newVersion" }

Write-Host '[release] Staging changes (excluding private signing key and dist/)...' -ForegroundColor Cyan
git add -A
$stagedSecrets = git diff --cached --name-only | Where-Object { $_ -match '\.pem$' -or $_ -match '^dist/' -or $_ -match '^\.amo-credentials' }
if ($stagedSecrets) {
  git reset -q HEAD -- $stagedSecrets
  throw "SAFETY ABORT: Refusing to commit sensitive/staging path(s): $($stagedSecrets -join ', ')"
}

$pending = git status --porcelain
if (-not $pending) {
  Write-Host '[release] Working tree clean - nothing to commit.' -ForegroundColor Yellow
  exit 0
}

git commit -m $commitMsg
if ($LASTEXITCODE -ne 0) {
  throw 'git commit failed.'
}

if (-not $NoPush) {
  Write-Host '[release] Pushing to origin main...' -ForegroundColor Cyan
  git push -u origin main
  if ($LASTEXITCODE -ne 0) {
    throw 'git push failed.'
  }
  Write-Host "[release] Released v$newVersion! Connected browsers will auto-update from GitHub." -ForegroundColor Green
} else {
  Write-Host "[release] Committed v$newVersion locally (-NoPush set)." -ForegroundColor Yellow
}
