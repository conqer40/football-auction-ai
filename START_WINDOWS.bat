@echo off
chcp 65001 >nul
cd /d "%~dp0"

if not exist .env copy .env.example .env >nul

start "" cmd /c "ping 127.0.0.1 -n 3 >nul & start http://localhost:3000"

where node >nul 2>nul
if %errorlevel%==0 (
    node server.js
) else (
    "C:\Program Files\nodejs\node.exe" server.js
)

pause
