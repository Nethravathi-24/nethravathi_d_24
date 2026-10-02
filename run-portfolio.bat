@echo off
title Nethravathi D - Portfolio Web App
color 0A
cd /d "%~dp0"

echo ============================================================
echo           NETHRAVATHI D - PERSONAL PORTFOLIO
echo ============================================================
echo.

IF NOT EXIST node_modules (
    echo [!] node_modules not found. Installing dependencies...
    call npm install
)

echo [1/2] Building production bundle...
call npm run build

echo.
echo [2/2] Launching web server at http://localhost:5173...
echo.
start http://localhost:5173
call npx vite preview --port 5173

pause
