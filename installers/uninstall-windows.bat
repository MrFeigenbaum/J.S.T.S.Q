@echo off
setlocal
net session >nul 2>&1
if %errorlevel% neq 0 (
  echo Requesting Administrator privileges to remove J.S.T.S.Q policy...
  powershell -NoProfile -Command "Start-Process -FilePath '%~f0' -Verb RunAs"
  exit /b
)

set "EXT_ID=kcmbgfaiinjjflcdbkfhffocieogjlml"
set "SOURCE_URL=https://raw.githubusercontent.com/MrFeigenbaum/J.S.T.S.Q/*"

powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$extId = $env:EXT_ID; $sourceUrl = $env:SOURCE_URL;" ^
  "$roots = @('HKLM:\SOFTWARE\Policies\Google\Chrome','HKLM:\SOFTWARE\Policies\Microsoft\Edge','HKLM:\SOFTWARE\Policies\BraveSoftware\Brave','HKLM:\SOFTWARE\Policies\Chromium','HKLM:\SOFTWARE\Policies\Vivaldi','HKLM:\SOFTWARE\Policies\Opera Software\Opera Stable');" ^
  "function Remove-PolicyEntry($keyPath, $pattern) {" ^
  "  if (-not (Test-Path $keyPath)) { return 0 }" ^
  "  $item = Get-ItemProperty -Path $keyPath; $removed = 0;" ^
  "  foreach ($p in @($item.PSObject.Properties | Where-Object { $_.Name -notmatch '^PS' })) {" ^
  "    if ([string]$p.Value -like $pattern -or [string]$p.Value -like '*MrFeigenbaum/J.S.T.S.Q*') {" ^
  "      Remove-ItemProperty -Path $keyPath -Name $p.Name -ErrorAction SilentlyContinue; $removed++" ^
  "    }" ^
  "  }" ^
  "  return $removed" ^
  "}" ^
  "foreach ($r in $roots) {" ^
  "  $n1 = Remove-PolicyEntry \"$r\ExtensionInstallForcelist\" \"$extId*\";" ^
  "  $n2 = Remove-PolicyEntry \"$r\ExtensionInstallSources\" $sourceUrl;" ^
  "  if (($n1 + $n2) -gt 0) { Write-Host \"[REMOVED] $r ($n1 forcelist, $n2 sources)\" }" ^
  "}"

echo.
echo J.S.T.S.Q policy entries removed cleanly. Restart your browser(s) to apply.
pause
