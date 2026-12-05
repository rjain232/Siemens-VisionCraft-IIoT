@echo off
setlocal
set "ROOT_DIR=%~dp0.."
set "TARGET_DIR=%~1"
if "%TARGET_DIR%"=="" set "TARGET_DIR=%~dp0src\screens"

echo [1/2] Exporting all SimaticML XML screens to standalone JSX...
node "%ROOT_DIR%\ImageToJSX_Agent\export_all_jsx.js"
if errorlevel 1 (
  echo ERROR: Batch JSX export failed.
  exit /b 1
)

echo [2/3] Copying all generated JSX screens to "%TARGET_DIR%"...
if not exist "%TARGET_DIR%" mkdir "%TARGET_DIR%"
xcopy /Y /Q "%ROOT_DIR%\ALL_SCREENS_XML\*.jsx" "%TARGET_DIR%\"

echo [3/3] Copying TIA graphics to "%~dp0public\tia_graphics"...
if not exist "%~dp0public\tia_graphics" mkdir "%~dp0public\tia_graphics"
xcopy /Y /Q /E "%ROOT_DIR%\ImageToJSX_Agent\public\tia_graphics\*" "%~dp0public\tia_graphics\"

echo Done! All screens and graphics deployed.
