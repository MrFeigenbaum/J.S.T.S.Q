@echo off
setlocal
net session >nul 2>&1
if %errorlevel% neq 0 (
  echo Requesting Administrator privileges to install J.S.T.S.Q policy across Chromium and Firefox browsers...
  powershell -NoProfile -Command "Start-Process -FilePath '%~f0' -Verb RunAs"
  exit /b
)

set "EXT_ID=kcmbgfaiinjjflcdbkfhffocieogjlml"
set "UPDATE_URL=https://raw.githubusercontent.com/MrFeigenbaum/J.S.T.S.Q/main/updates/update.xml"
set "SOURCE_URL=https://raw.githubusercontent.com/MrFeigenbaum/J.S.T.S.Q/*"
set "FF_ID=jstsq@mrfeigenbaum.github.io"
set "FF_XPI_URL=https://raw.githubusercontent.com/MrFeigenbaum/J.S.T.S.Q/main/updates/jstsq-firefox.xpi"

powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$extId = $env:EXT_ID; $entry = \"$extId;$($env:UPDATE_URL)\"; $sourceUrl = $env:SOURCE_URL;" ^
  "$roots = @('HKLM:\SOFTWARE\Policies\Google\Chrome','HKLM:\SOFTWARE\Policies\Microsoft\Edge','HKLM:\SOFTWARE\Policies\BraveSoftware\Brave','HKLM:\SOFTWARE\Policies\Chromium','HKLM:\SOFTWARE\Policies\Vivaldi','HKLM:\SOFTWARE\Policies\Opera Software\Opera Stable');" ^
  "function Add-PolicyEntry($keyPath, $val, $matchPrefix) {" ^
  "  if (-not (Test-Path $keyPath)) { New-Item -Path $keyPath -Force | Out-Null }" ^
  "  $item = Get-ItemProperty -Path $keyPath;" ^
  "  $existing = @($item.PSObject.Properties | Where-Object { $_.Name -notmatch '^PS' });" ^
  "  foreach ($p in $existing) { if ([string]$p.Value -eq $val -or ($matchPrefix -and [string]$p.Value -like \"$matchPrefix*\")) { return 'already' } }" ^
  "  $idx = 1; while ($existing.Name -contains [string]$idx) { $idx++ }" ^
  "  New-ItemProperty -Path $keyPath -Name ([string]$idx) -Value $val -PropertyType String -Force | Out-Null;" ^
  "  return 'added'" ^
  "}" ^
  "foreach ($r in $roots) {" ^
  "  $r1 = Add-PolicyEntry \"$r\ExtensionInstallForcelist\" $entry \"$extId;\";" ^
  "  $r2 = Add-PolicyEntry \"$r\ExtensionInstallSources\" $sourceUrl $sourceUrl;" ^
  "  Write-Host (\"[OK] {0} (Forcelist: {1}, Sources: {2})\" -f $r, $r1, $r2)" ^
  "}" ^
  "$ffId = $env:FF_ID; $ffUrl = $env:FF_XPI_URL;" ^
  "$ffDirs = @('C:\Program Files\Mozilla Firefox','C:\Program Files (x86)\Mozilla Firefox','C:\Program Files\Firefox Developer Edition','C:\Program Files\Firefox Nightly');" ^
  "$ffInstalled = $false;" ^
  "foreach ($d in $ffDirs) {" ^
  "  if (-not (Test-Path -LiteralPath $d)) { continue }" ^
  "  $ffInstalled = $true;" ^
  "  $distDir = Join-Path $d 'distribution';" ^
  "  if (-not (Test-Path -LiteralPath $distDir)) { New-Item -ItemType Directory -Path $distDir -Force | Out-Null }" ^
  "  $polPath = Join-Path $distDir 'policies.json';" ^
  "  $rootObj = [ordered]@{};" ^
  "  if (Test-Path -LiteralPath $polPath) {" ^
  "    try {" ^
  "      $loaded = Get-Content -LiteralPath $polPath -Raw -Encoding UTF8 | ConvertFrom-Json;" ^
  "      if ($loaded) { foreach ($prop in $loaded.PSObject.Properties) { $rootObj[$prop.Name] = $prop.Value } }" ^
  "    } catch { $rootObj = [ordered]@{} }" ^
  "  }" ^
  "  $polObj = [ordered]@{};" ^
  "  if ($rootObj.Contains('policies') -and $rootObj['policies']) {" ^
  "    foreach ($prop in $rootObj['policies'].PSObject.Properties) { $polObj[$prop.Name] = $prop.Value }" ^
  "  }" ^
  "  $extSet = [ordered]@{};" ^
  "  if ($polObj.Contains('ExtensionSettings') -and $polObj['ExtensionSettings']) {" ^
  "    foreach ($prop in $polObj['ExtensionSettings'].PSObject.Properties) { $extSet[$prop.Name] = $prop.Value }" ^
  "  }" ^
  "  $extSet[$ffId] = [ordered]@{ installation_mode = 'force_installed'; install_url = $ffUrl };" ^
  "  $polObj['ExtensionSettings'] = $extSet;" ^
  "  $rootObj['policies'] = $polObj;" ^
  "  $json = ($rootObj | ConvertTo-Json -Depth 12);" ^
  "  [System.IO.File]::WriteAllText($polPath, $json, [System.Text.UTF8Encoding]::new($false));" ^
  "  Write-Host (\"[OK] Firefox policy -> {0}\" -f $polPath)" ^
  "}" ^
  "if (-not $ffInstalled) { Write-Host '[INFO] No Firefox installation folder found; skipped Firefox policy.' }"

echo.
echo J.S.T.S.Q auto-update policy installed for Chromium browsers and any detected Firefox!
echo Restart your browser(s) or open chrome://policy and click "Reload policies".
echo Note: Standard Release Firefox requires updates/jstsq-firefox.xpi to be signed via Mozilla AMO.
pause
