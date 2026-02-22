@echo off
echo.
echo ======================================
echo EVENT MANAGER APP - Setup Completo
echo ======================================
echo.

echo [1/4] Installazione dipendenze Backend...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo Errore nell'installazione Backend
    exit /b 1
)

echo.
echo [2/4] Installazione dipendenze Frontend...
cd ..\frontend
call npm install
if %errorlevel% neq 0 (
    echo Errore nell'installazione Frontend
    exit /b 1
)

cd ..

echo.
echo ======================================
echo Setup COMPLETATO! 
echo ======================================
echo.
echo Per avviare l'app:
echo.
echo Terminal 1 - Backend:
echo   cd backend
echo   npm start
echo.
echo Terminal 2 - Frontend:
echo   cd frontend
echo   npm run dev
echo.
echo Poi apri: http://localhost:3000
echo.
pause
