@echo off
setlocal
cd /d "%~dp0"

if exist "venv\Scripts\python.exe" (
  set PYTHON=venv\Scripts\python.exe
) else (
  set PYTHON=python
)

start "Raksha Analytics" cmd /k "%PYTHON% -m uvicorn analytics.app:app --host 0.0.0.0 --port 8001"
start "Raksha Inventory" cmd /k "%PYTHON% -m uvicorn inventory.app:app --host 0.0.0.0 --port 8002"

echo Starting FastAPI services...
echo Analytics: http://127.0.0.1:8001/api/v1/analytics/health
echo Inventory: http://127.0.0.1:8002/api/v1/inventory/health
