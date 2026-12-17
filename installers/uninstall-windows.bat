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
set "FF_ID=jstsq@mrfeigenbaum.github.io"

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
  "}" ^
  "$ffId = $env:FF_ID;" ^
  "$ffDirs = @('C:\Program Files\Mozilla Firefox','C:\Program Files (x86)\Mozilla Firefox','C:\Program Files\Firefox Developer Edition','C:\Program Files\Firefox Nightly');" ^
  "foreach ($d in $ffDirs) {" ^
  "  $polPath = Join-Path $d 'distribution\policies.json';" ^
  "  if (-not (Test-Path -LiteralPath $polPath)) { continue }" ^
  "  try {" ^
  "    $loaded = Get-Content -LiteralPath $polPath -Raw -Encoding UTF8 | ConvertFrom-Json;" ^
  "    if (-not $loaded -or -not $loaded.policies -or -not $loaded.policies.ExtensionSettings) { continue }" ^
  "    $rootObj = [ordered]@{}; foreach ($prop in $loaded.PSObject.Properties) { $rootObj[$prop.Name] = $prop.Value };" ^
  "    $polObj = [ordered]@{}; foreach ($prop in $rootObj['policies'].PSObject.Properties) { $polObj[$prop.Name] = $prop.Value };" ^
  "    $extSet = [ordered]@{}; foreach ($prop in $polObj['ExtensionSettings'].PSObject.Properties) { if ($prop.Name -ne $ffId) { $extSet[$prop.Name] = $prop.Value } };" ^
  "    if ($extSet.Count -eq $polObj['ExtensionSettings'].PSObject.Properties.Count) { continue }" ^
  "    if ($extSet.Count -gt 0) { $polObj['ExtensionSettings'] = $extSet } else { $polObj.Remove('ExtensionSettings') }" ^
  "    if ($polObj.Count -gt 0) { $rootObj['policies'] = $polObj } else { $rootObj.Remove('policies') }" ^
  "    if ($rootObj.Count -gt 0) {" ^
  "      [System.IO.File]::WriteAllText($polPath, ($rootObj | ConvertTo-Json -Depth 12), [System.Text.UTF8Encoding]::new($false));" ^
  "      Write-Host \"[REMOVED] $ffId from $polPath\"" ^
  "    } else {" ^
  "      Remove-Item -LiteralPath $polPath -Force;" ^
  "      Write-Host \"[REMOVED] $polPath\"" ^
  "    }" ^
  "  } catch { Write-Host \"[WARN] Failed to parse $polPath\" }" ^
  "}"

echo.
echo J.S.T.S.Q policy entries removed cleanly. Restart your browser(s) to apply.
pause
