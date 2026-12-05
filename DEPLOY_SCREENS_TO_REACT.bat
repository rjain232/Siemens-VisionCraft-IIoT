@echo off
setlocal
set "TARGET_DIR=%~1"
if "%TARGET_DIR%"=="" set "TARGET_DIR=%~dp0DummyReactHMI\src\screens"

echo [1/2] Exporting all SimaticML XML screens to standalone JSX...
node "%~dp0ImageToJSX_Agent\export_all_jsx.js"
if errorlevel 1 (
  echo ERROR: Batch JSX export failed.
  exit /b 1
)

echo [2/2] Copying all generated JSX screens to "%TARGET_DIR%"...
if not exist "%TARGET_DIR%" mkdir "%TARGET_DIR%"
xcopy /Y /Q "%~dp0ALL_SCREENS_XML\*.jsx" "%TARGET_DIR%\"

echo Done! All screens deployed to "%TARGET_DIR%".
