// Ключ для хранения JWT токена в localStorage
export const JWT_STORAGE_KEY = 'jwt'
export const USER_NAME_STORAGE_KEY = 'userName'
export const USER_EMAIL_STORAGE_KEY = 'userEmail'
export const USER_PHONE_STORAGE_KEY = 'userPhone'

// URL backend сервиса по умолчанию (используется, если VITE_BACKEND_URL не задан)
export const DEFAULT_BACKEND_URL = 'http://127.0.0.1:8080/'

// Заголовок авторизации Bearer
export const AUTHORIZATION_HEADER = 'Authorization'

// Префикс Bearer для токена
export const BEARER_PREFIX = 'Bearer '

/**
 * Функция для получения URL backend сервиса.
 * Приоритет отдаётся переменной окружения VITE_BACKEND_URL.
 * Если она не задана, используется DEFAULT_BACKEND_URL.
 *
 * @returns {string} URL backend сервиса
 */
const getBackendUrl = (): string => {
  const url = import.meta.env.VITE_BACKEND_URL || DEFAULT_BACKEND_URL

  if (!import.meta.env.VITE_BACKEND_URL) {
    console.error(
      'Переменная окружения VITE_BACKEND_URL не определена. Используется URL по умолчанию.'
    )
  }
  console.info('URL бэкенда:', url)
  return url
}

// URL backend сервиса
export const BACKEND_URL = getBackendUrl()
