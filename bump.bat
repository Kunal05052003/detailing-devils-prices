@echo off
rem Double-click this to bump the cache version before you push.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0bump.ps1"
echo.
pause
