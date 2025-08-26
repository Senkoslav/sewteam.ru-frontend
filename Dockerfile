# Используем базовый образ nginx для фронтенда
FROM nginx:latest

# Копируем файлы фронтенда в директорию nginx
COPY dist /usr/share/nginx/html

# Добавляем конфигурацию, обрабатывающую запросы Vue.js роутинга
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Открываем порт 80 для фронтенда
EXPOSE 80
