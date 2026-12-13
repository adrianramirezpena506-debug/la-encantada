@echo off
setlocal
cd /d "%~dp0"
title La Encantada - Mantenga esta ventana abierta
if not exist "dist\index.html" call npm.cmd run build
node.exe localhost.mjs --open
if errorlevel 1 pause
