@echo off
cd /d "%~dp0.."
if not exist "Frontend\dist\index.html" call npm.cmd --prefix Frontend run build
if errorlevel 1 goto failed
node Backend\src\server.js --open
:failed
pause
