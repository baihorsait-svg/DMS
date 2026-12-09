@echo off
rem Avvia un piccolo server locale e apre la pagina (visualizzatore PDF completo)
cd /d "%~dp0"
where python >nul 2>nul && (start "" http://localhost:8080/index.html & python -m http.server 8080 & goto :eof)
where py >nul 2>nul && (start "" http://localhost:8080/index.html & py -m http.server 8080 & goto :eof)
echo Python non trovato: apro la pagina direttamente (PDF col visualizzatore del browser).
start "" index.html
