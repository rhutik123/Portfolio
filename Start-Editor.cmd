@echo off
setlocal
cd /d "%~dp0"
if not exist ".venv\Scripts\python.exe" (
  echo Follow docs\DEVELOPMENT_SETUP.md to install the Python dependencies.
  exit /b 1
)
if defined PORTFOLIO_ENV_FILE (
  echo Custom environment detected. Use the manual Django commands in docs\DEVELOPMENT_SETUP.md.
  exit /b 1
)
if "%PRODUCTION%"=="1" exit /b 1
if not exist "dist\.vite\manifest.json" (
  call npm.cmd run build || exit /b 1
)
".venv\Scripts\python.exe" backend\localdb.py start || exit /b 1
".venv\Scripts\python.exe" backend\manage.py migrate --noinput || exit /b 1
".venv\Scripts\python.exe" backend\manage.py owner --initialize || exit /b 1
echo Portfolio at http://127.0.0.1:8000/
echo Editor at http://127.0.0.1:8000/owner/ - sign in as owner.
".venv\Scripts\python.exe" backend\manage.py runserver 127.0.0.1:8000 --noreload
