@echo off
REM Event Manager - Simple App Launcher
REM Questo script avvia l'app nel browser predefinito

title Event Manager - Loading...
echo.
echo ==========================================
echo     EVENT MANAGER - Avvio in corso...
echo ==========================================
echo.

REM Ottieni il percorso della cartella corrente
set APP_DIR=%~dp0
set HTML_FILE=%APP_DIR%index.html

REM Apri il file HTML nel browser predefinito
if exist "%HTML_FILE%" (
    echo Apertura app: %HTML_FILE%
    echo.
    start "" "%HTML_FILE%"
    echo.
    echo ==========================================
    echo App aperta nel tuo browser!
    echo ==========================================
    echo.
    echo Funzionalità:
    echo  - Visualizza 6 eventi sample
    echo  - Prenota biglietti
    echo  - Attiva skip queue
    echo  - Crea nuovi eventi
    echo  - Vedi le tue prenotazioni
    echo.
    echo I dati sono salvati localmente nel browser
    echo (verranno conservati tra le sessioni)
    echo.
    echo Buon divertimento! 🎉
    echo.
    pause
) else (
    echo ERRORE: index.html non trovato!
    echo Assicurati che il file sia nella stessa cartella di questo script
    pause
    exit /b 1
)
