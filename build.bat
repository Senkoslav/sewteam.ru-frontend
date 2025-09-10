@echo off
REM Скрипт для сборки фронтенда на Windows

echo 🚀 Начинаем сборку фронтенда...

REM Проверяем наличие Node.js
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js не установлен
    exit /b 1
)

REM Проверяем наличие npm
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm не установлен
    exit /b 1
)

echo 📦 Устанавливаем зависимости...
call npm ci
if %errorlevel% neq 0 (
    echo ❌ Ошибка установки зависимостей
    exit /b 1
)

echo 🔨 Собираем проект...
call npm run build
if %errorlevel% neq 0 (
    echo ❌ Ошибка сборки проекта
    exit /b 1
)

echo 📁 Проверяем результат сборки...
if exist "dist" (
    echo ✅ Папка dist создана успешно
    dir dist
) else (
    echo ❌ Папка dist не создана
    exit /b 1
)

echo 🐳 Собираем Docker образ...
docker build -t sewteam-frontend:latest .
if %errorlevel% neq 0 (
    echo ❌ Ошибка сборки Docker образа
    exit /b 1
)

echo ✅ Сборка завершена успешно!
echo 🚀 Для запуска используйте: docker run -p 80:80 sewteam-frontend:latest