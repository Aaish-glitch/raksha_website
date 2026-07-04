$ErrorActionPreference = 'Stop'
$serviceDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $serviceDir

if (Test-Path (Join-Path $serviceDir 'venv\Scripts\python.exe')) {
    $pythonExe = Join-Path $serviceDir 'venv\Scripts\python.exe'
} else {
    $pythonExe = (Get-Command python).Source
}

Start-Process -FilePath $pythonExe -ArgumentList @('-m','uvicorn','analytics.app:app','--host','0.0.0.0','--port','8001') -WindowStyle Hidden
Start-Process -FilePath $pythonExe -ArgumentList @('-m','uvicorn','inventory.app:app','--host','0.0.0.0','--port','8002') -WindowStyle Hidden

Write-Host 'Starting FastAPI services...'
Write-Host 'Analytics: http://127.0.0.1:8001/api/v1/analytics/health'
Write-Host 'Inventory: http://127.0.0.1:8002/api/v1/inventory/health'
