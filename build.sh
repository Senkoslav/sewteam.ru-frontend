#!/bin/bash

# Скрипт для сборки фронтенда

set -e  # Остановить при ошибке

echo "🚀 Начинаем сборку фронтенда..."

# Проверяем наличие Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js не установлен"
    exit 1
fi

# Проверяем наличие npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm не установлен"
    exit 1
fi

echo "📦 Устанавливаем зависимости..."
npm ci

echo "🔨 Собираем проект..."
npm run build

echo "📁 Проверяем результат сборки..."
if [ -d "dist" ]; then
    echo "✅ Папка dist создана успешно"
    echo "📊 Размер папки dist: $(du -sh dist | cut -f1)"
    echo "📄 Файлы в dist:"
    ls -la dist/
else
    echo "❌ Папка dist не создана"
    exit 1
fi

echo "🐳 Собираем Docker образ..."
docker build -t sewteam-frontend:latest .

echo "✅ Сборка завершена успешно!"
echo "🚀 Для запуска используйте: docker run -p 80:80 sewteam-frontend:latest"