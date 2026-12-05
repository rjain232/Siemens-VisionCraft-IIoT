@echo off
set "DEST=C:\Program Files\Siemens\Automation\Portal V20\AddIns"
echo Copying TIA V20 Add-Ins to "%DEST%"...
for /r "C:\Users\SDS\Downloads\TIA_Tools_V20_All" %%F in (*.addin) do (
    echo Copying %%~nxF...
    copy /y "%%F" "%DEST%\"
)
echo Done! Activate the Add-Ins in TIA Portal's right-side Add-Ins pane.
pause
