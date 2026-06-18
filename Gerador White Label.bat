@echo off
REM Inicia o Gerador de Aplicativos White Label Android.
REM Procura por uma instalacao de Python (python ou py) e executa a interface.

cd /d "%~dp0"

where python >nul 2>nul
if %errorlevel%==0 (
    start "" pythonw "%~dp0gerador\gerador.py"
    goto :eof
)

where py >nul 2>nul
if %errorlevel%==0 (
    start "" pyw "%~dp0gerador\gerador.py"
    goto :eof
)

echo Python nao foi encontrado. Instale o Python 3 em https://www.python.org/downloads/
echo e marque a opcao "Add Python to PATH" durante a instalacao.
pause
