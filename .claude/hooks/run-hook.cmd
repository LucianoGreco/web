: << 'CMDBLOCK'
@echo off
REM Polyglot wrapper — corre scripts .sh en Windows, macOS y Linux
REM Uso: run-hook.cmd <nombre-script.sh>
REM Requiere Git for Windows instalado (incluye bash.exe).
REM No hardcodea la ruta: prueba las ubicaciones habituales y, si no,
REM la deriva de `where git` o del PATH.

setlocal
set "HOOK_DIR=%~dp0"
set "SCRIPT_NAME=%~1"
set "BASH="

if exist "%ProgramFiles%\Git\bin\bash.exe" set "BASH=%ProgramFiles%\Git\bin\bash.exe"
if not defined BASH if exist "%ProgramFiles(x86)%\Git\bin\bash.exe" set "BASH=%ProgramFiles(x86)%\Git\bin\bash.exe"
if not defined BASH if exist "%LocalAppData%\Programs\Git\bin\bash.exe" set "BASH=%LocalAppData%\Programs\Git\bin\bash.exe"

if not defined BASH (
  for /f "delims=" %%G in ('where git 2^>nul') do (
    if not defined BASH (
      for %%D in ("%%~dpG..") do (
        if exist "%%~fD\bin\bash.exe" set "BASH=%%~fD\bin\bash.exe"
      )
    )
  )
)

if not defined BASH (
  for /f "delims=" %%B in ('where bash 2^>nul') do (
    echo %%B | find /I "System32" >nul || set "BASH=%%B"
  )
)

if not defined BASH (
  echo [run-hook] No se encontro Git Bash. Instala Git for Windows o agrega bash.exe al PATH. 1>&2
  exit /b 0
)

"%BASH%" -l "%HOOK_DIR%%SCRIPT_NAME%"
exit /b
CMDBLOCK

# Unix/macOS corre desde aquí
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
SCRIPT_NAME="$1"
shift
"${SCRIPT_DIR}/${SCRIPT_NAME}" "$@"
