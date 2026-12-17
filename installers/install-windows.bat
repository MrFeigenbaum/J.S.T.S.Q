@echo off
setlocal
net session >nul 2>&1
if %errorlevel% neq 0 (
  echo Requesting Administrator privileges to install J.S.T.S.Q policy across all Chromium browsers...
  powershell -NoProfile -Command "Start-Process -FilePath '%~f0' -Verb RunAs"
  exit /b
)

set "EXT_ID=kcmbgfaiinjjflcdbkfhffocieogjlml"
set "UPDATE_URL=https://raw.githubusercontent.com/MrFeigenbaum/J.S.T.S.Q/main/updates/update.xml"
set "SOURCE_URL=https://raw.githubusercontent.com/MrFeigenbaum/J.S.T.S.Q/*"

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
  "}"

echo.
echo J.S.T.S.Q auto-update policy installed for Chrome, Edge, Brave, Chromium, Vivaldi, and Opera!
echo Restart your browser(s) or open chrome://policy and click "Reload policies".
pause
