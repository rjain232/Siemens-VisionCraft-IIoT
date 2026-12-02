@echo off
setlocal
cd /d "%~dp0"

set "BACKUP=%~1"
if "%BACKUP%"=="" (
  set /p "BACKUP=Enter TIA Backup folder name under BACKUPS\ [MB020_080_REV03]: "
)
if "%BACKUP%"=="" set "BACKUP=MB020_080_REV03"

echo.
echo [Step 1/4] Checking TIA Openness Bridge...
set "BRIDGE_EXE=JSW_Backend\TIA_Antigravity\TIA_Openness_Bridge\bin\Debug\net48\TIA_Openness_Bridge.exe"
if not exist "%BRIDGE_EXE%" goto :skip_bridge

tasklist /FI "IMAGENAME eq TIA_Openness_Bridge.exe" 2>NUL | find /I "TIA_Openness_Bridge.exe" >NUL
if errorlevel 1 (
  start "" "%BRIDGE_EXE%"
  timeout /t 3 /nobreak >NUL
)
echo [Step 2/4] Waiting for TIA Portal Openness attach (click "Yes to all" in TIA Portal) and exporting screens...
powershell -NoProfile -Command "$ok = $false; for ($i = 1; $i -le 12; $i++) { try { $r = Invoke-RestMethod -Uri 'http://127.0.0.1:5088/export-screens' -TimeoutSec 30; if ($r.success) { Write-Host ('Exported: ' + $r.exportedCount); New-Item -ItemType Directory -Force -Path 'BACKUPS\%BACKUP%\screens' | Out-Null; Copy-Item 'ALL_SCREENS_XML\*.xml' ('BACKUPS\%BACKUP%\screens\') -Force; $ok = $true; break } else { Write-Host ('Waiting for TIA Portal attach (' + $i + '/12): ' + $r.error) } } catch { Write-Host ('Waiting for Openness Bridge (' + $i + '/12)...') }; Start-Sleep -Seconds 5 }; if (-not $ok) { exit 1 }"
if errorlevel 1 (
  echo [ERROR] Openness export is required. Open the project in TIA Portal and attach TIA_Openness_Bridge.exe, then retry.
  pause
  exit /b 1
)
goto :after_bridge

:skip_bridge
echo [Step 1/4] TIA_Openness_Bridge.exe not found (skipping Openness export).

:after_bridge
echo.
echo [Step 3/4] Transpiling screens, wiring RDF + OPC UA, and auditing...
node process_tia_backup.js "%BACKUP%"

echo.
echo [Step 4/4] Ensuring VisionCraft server (port 4080) is running...
powershell -NoProfile -Command "if (-not (Get-NetTCPConnection -LocalPort 4080 -State Listen -ErrorAction SilentlyContinue)) { Start-Process -FilePath 'node' -ArgumentList 'ImageToJSX_Agent/server.js' -WindowStyle Minimized; Start-Sleep -Seconds 2 }"
start "" "http://localhost:4080"
start "" "http://localhost:4080/hmitags.html"

echo.
echo Complete!
pause
