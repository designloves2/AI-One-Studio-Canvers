@echo off
chcp 65001 >nul
title AI ONE STUDIO CANVERS (waiting for ComfyUI)
echo Waiting for ComfyUI (127.0.0.1:8188) before starting Canvers...
echo (Gives up after 3 minutes and starts anyway.)
powershell -NoProfile -Command "$deadline=(Get-Date).AddMinutes(3); while((Get-Date) -lt $deadline){ try { $null=Invoke-WebRequest -Uri 'http://127.0.0.1:8188/' -UseBasicParsing -TimeoutSec 2; Write-Host 'ComfyUI is ready.'; break } catch { Start-Sleep -Seconds 2 } }"
echo Stopping the Canvers server already running on port 8765 (if any)...
powershell -NoProfile -Command "Get-NetTCPConnection -LocalPort 8765 -State Listen -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique | Where-Object { $_ -gt 0 } | ForEach-Object { Write-Host ('  stopping PID ' + $_); Stop-Process -Id $_ -Force -ErrorAction SilentlyContinue }"
call "C:\AI\AI-One-Studio-Canvers\start.bat"
