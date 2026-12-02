@echo off
setlocal enabledelayedexpansion
title Siemens VisionCraft - Backup to Dynamic JSX Pipeline
color 0A

echo =======================================================================
echo   SIEMENS VISIONCRAFT - FRESH BACKUP TO DYNAMIC JSX PIPELINE
echo =======================================================================
echo.
echo  This pipeline:
echo  1. Opens File Explorer dialog to pick your Siemens Backup (.zap20 / .ap20)
echo  2. Connects to TIA Portal Openness to load the project ^& export screens
echo  3. Transpiles all XML screens to React 18 Dynamic JSX
echo  4. Launches the VisionCraft Digital Twin (Web + Real-time WebSockets)
echo =======================================================================
echo.

cd /d "%~dp0"

:: -------------------------------------------------------------------------
:: STEP 1: Verify Node.js and Environment
:: -------------------------------------------------------------------------
where node >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo [ERROR] Node.js is not found in PATH. Please install or add to PATH.
    pause
    exit /b 1
)

:: -------------------------------------------------------------------------
:: STEP 2: Ask user to browse or attach
:: -------------------------------------------------------------------------
echo =======================================================================
echo  [STEP 1/3] SELECT SIEMENS BACKUP FILE
echo =======================================================================
echo.
echo  Press [1] to Open Windows File Explorer to browse and select backup file
echo  Press [2] to Type / Paste / Drag-and-drop the path manually
echo  Press [3] to Skip (Attach to currently open project in TIA Portal)
echo.

set "CHOICE=1"
set /p CHOICE="Select option [1, 2, or 3] (Default: 1): "

set "BACKUP_PATH="

if "%CHOICE%"=="1" (
    echo [*] Opening Windows File Explorer to select Siemens backup...
    for /f "usebackq delims=" %%I in (`powershell -NoProfile -Command "Add-Type -AssemblyName System.Windows.Forms; $f = New-Object System.Windows.Forms.OpenFileDialog; $f.Title = 'Select Siemens Backup File'; $f.Filter = 'Siemens Projects (*.zap20;*.ap20)|*.zap20;*.ap20|All Files (*.*)|*.*'; if ($f.ShowDialog() -eq [System.Windows.Forms.DialogResult]::OK) { Write-Output $f.FileName }"`) do (
        set "BACKUP_PATH=%%I"
    )
) else if "%CHOICE%"=="2" (
    set /p BACKUP_PATH="Enter or drag-and-drop Backup Path: "
)

:: Remove quotes if any
if defined BACKUP_PATH (
    set BACKUP_PATH=!BACKUP_PATH:"=!
)

if defined BACKUP_PATH (
    if exist "!BACKUP_PATH!" (
        echo.
        echo [SELECTED BACKUP] !BACKUP_PATH!
    ) else (
        echo.
        echo [!] File "!BACKUP_PATH!" not found on disk. Attaching to active TIA Portal instance.
        set "BACKUP_PATH="
    )
) else (
    echo.
    echo [*] No file selected. Will attach to currently active project in TIA Portal.
)

:: -------------------------------------------------------------------------
:: STEP 3: Connect via TIA Openness Bridge
:: -------------------------------------------------------------------------
echo.
echo =======================================================================
echo  [STEP 2/3] TIA OPENNESS BRIDGE ^& EXPORT
echo =======================================================================
if exist "JSW_Backend\TIA_Antigravity\TIA_Openness_Bridge\bin\Debug\net48\TIA_Openness_Bridge.exe" (
    echo [*] Launching TIA Openness Bridge...
    if defined BACKUP_PATH (
        start "TIA Openness Bridge" "JSW_Backend\TIA_Antigravity\TIA_Openness_Bridge\bin\Debug\net48\TIA_Openness_Bridge.exe" "!BACKUP_PATH!"
    ) else (
        start "TIA Openness Bridge" "JSW_Backend\TIA_Antigravity\TIA_Openness_Bridge\bin\Debug\net48\TIA_Openness_Bridge.exe"
    )
    timeout /t 4 >nul
) else (
    echo [!] TIA Openness Bridge executable not found.
    echo [*] Continuing with existing XML screens in ALL_SCREENS_XML.
)

:: -------------------------------------------------------------------------
:: STEP 4: Transpile all XML Screens to Dynamic JSX
:: -------------------------------------------------------------------------
echo.
echo =======================================================================
echo  [STEP 3/3] TRANSPILE SIMATIC XML -^> DYNAMIC REACT JSX
echo =======================================================================
cd /d "%~dp0ImageToJSX_Agent"
node batchTranspileAllScreens.js
if %ERRORLEVEL% neq 0 (
    echo [ERROR] Transpilation encountered errors.
    pause
    exit /b 1
)

:: -------------------------------------------------------------------------
:: STEP 5: Launch VisionCraft Digital Twin Stack
:: -------------------------------------------------------------------------
echo.
echo =======================================================================
echo  LAUNCHING VISIONCRAFT DIGITAL TWIN
echo =======================================================================
echo  Starting ImageToJSX Web ^& WebSocket server on Port 4080...
start "VisionCraft JSX Digital Twin (Port 4080)" cmd /k "cd /d "%~dp0ImageToJSX_Agent" && npm start"

timeout /t 2 >nul

echo.
echo =======================================================================
echo  PIPELINE COMPLETE!
echo =======================================================================
echo  - Dynamic JSX Screens Generated in: ALL_SCREENS_XML/
echo  - Digital Twin UI Live at: http://localhost:4080
echo  - Real-time Tag WebSocket:  ws://localhost:4080
echo =======================================================================
echo.
pause
