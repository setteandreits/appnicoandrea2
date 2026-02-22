@echo off
REM ╔══════════════════════════════════════════════════════════════╗
REM ║      NEON NIGHTS PREMIUM - QUICK START BATCH SCRIPT         ║
REM ║                                                              ║
REM ║  Questo script avvia il server locale e apre il browser     ║
REM ╚══════════════════════════════════════════════════════════════╝

color 0B
cls

echo ╔══════════════════════════════════════════════════════════════╗
echo ║                                                              ║
echo ║       🚀 NEON NIGHTS PREMIUM v2.0 - QUICK START 🚀          ║
echo ║                                                              ║
echo ║  Questo script avvierà il server locale e aprirà il sito    ║
echo ║                                                              ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.

REM Controlla se Python è installato
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ ERRORE: Python non trovato!
    echo.
    echo Per favore installa Python da: https://www.python.org/downloads/
    echo.
    pause
    exit /b 1
)

echo ✓ Python trovato
echo.

REM Naviga alla cartella del progetto
cd /d %~dp0
echo ✓ Navigazione completata
echo.

echo ═══════════════════════════════════════════════════════════════
echo  Avvio del server locale...
echo ═══════════════════════════════════════════════════════════════
echo.

REM Avvia il server in background
start cmd /k python -m http.server 8000

REM Attendi che il server si avvii
timeout /t 2 /nobreak

REM Apri il browser
echo.
echo ✓ Server avviato su http://localhost:8000
echo.
echo 🌐 Apertura del browser...
echo.

start "" http://localhost:8000/index-premium.html

echo ═══════════════════════════════════════════════════════════════
echo.
echo ✅ Pronto! Il browser dovrebbe aprirsi automaticamente.
echo.
echo Se non si apre, vai a: http://localhost:8000/index-premium.html
echo.
echo 🧪 TESTING QUICK CHECKLIST:
echo    1. Clicca 🔊 nel navbar → audio dovrebbe partire
echo    2. Scrivi "Techno" nella search → evento Berlin compare
echo    3. Clicca ❤️ su un evento → diventa rosso
echo    4. Vai a "Preferiti" → evento salvato
echo    5. Ricarica pagina (F5) → evento ancora salvato
echo    6. Premi F12 → Console dovrebbe essere pulita
echo.
echo 📱 PER TESTARE SU MOBILE:
echo    Premi Ctrl+Shift+M in browser → DevTools mode on
echo.
echo ═══════════════════════════════════════════════════════════════
echo.

pause
