@echo off
cd /d "%~dp0"
where py.exe >nul 2>&1
if errorlevel 1 (
  python.exe -X utf8 serve.py 0
) else (
  py.exe -3 -X utf8 serve.py 0
)
if errorlevel 1 pause
