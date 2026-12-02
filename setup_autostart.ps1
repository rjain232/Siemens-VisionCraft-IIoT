# VisionCraft Auto-Start Setup Script

$targetBat = "C:\Users\SDS\Siemens-VisionCraft-IIoT\START_VISIONCRAFT_ON_OTHER_LAPTOP.bat"
$startupFolder = [System.Environment]::GetFolderPath('Startup')

Write-Host "Configuring VisionCraft to automatically start on boot..." -ForegroundColor Cyan

# 1. Add Shortcut into Windows Startup Folder
$wshShell = New-Object -ComObject WScript.Shell
$shortcutPath = Join-Path -Path $startupFolder -ChildPath "VisionCraft_IIoT.lnk"
$shortcut = $wshShell.CreateShortcut($shortcutPath)
$shortcut.TargetPath = "cmd.exe"
$shortcut.Arguments = "/c `"$targetBat`""
$shortcut.WorkingDirectory = "C:\Users\SDS\Siemens-VisionCraft-IIoT"
$shortcut.WindowStyle = 7 # Minimized
$shortcut.Description = "Auto-launch Siemens VisionCraft IIoT Suite on Startup"
$shortcut.Save()

# 2. Add to Current User Run Registry Key (redundancy)
Set-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Run" -Name "SiemensVisionCraftIIoT" -Value "`"$targetBat`"" -Force -ErrorAction SilentlyContinue

Write-Host "VisionCraft IIoT has been successfully configured to launch on startup!" -ForegroundColor Green
Write-Host "Shortcut created at: $shortcutPath" -ForegroundColor Yellow
