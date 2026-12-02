@echo off
chcp 65001 >nul
title FarmaNorte - Inicializador

cd /d "%~dp0"

echo ============================================
echo           FARMANORTE - INICIALIZADOR
echo ============================================
echo.

where node >nul 2>&1

if errorlevel 1 (
    echo Node.js nao encontrado.
    echo Instale o Node.js LTS em https://nodejs.org/
    pause
    exit /b 1
)

where npm >nul 2>&1

if errorlevel 1 (
    echo NPM nao encontrado.
    pause
    exit /b 1
)

node scripts\iniciar-local.cjs

if errorlevel 1 (
    echo.
    echo Nao foi possivel iniciar o FarmaNorte.
    echo Verifique as mensagens acima.
)

pause