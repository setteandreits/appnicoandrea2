@echo off
echo.
echo ======================================
echo EVENT MANAGER - Setup Python
echo ======================================
echo.

echo [1/2] Installazione dipendenze Backend (Python)...
pip install -r requirements.txt
if %errorlevel% neq 0 (
    echo Errore nell'installazione dipendenze
    exit /b 1
)

echo.
echo ======================================
echo Setup COMPLETATO!
echo ======================================
echo.
echo Per avviare il Backend:
echo   python app.py
echo.
echo Il backend girà su: http://localhost:5000
echo.
pause
