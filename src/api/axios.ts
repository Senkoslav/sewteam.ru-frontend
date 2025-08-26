// ./api/axios.ts - Файл для настройки и экспорта экземпляра Axios

import axios from 'axios'
import type { InternalAxiosRequestConfig } from 'axios'
import { BACKEND_URL, JWT_STORAGE_KEY, AUTHORIZATION_HEADER, BEARER_PREFIX } from '../constants'
import { useStore } from '@/stores/store'

/**
 * Созданный экземпляр Axios для выполнения HTTP-запросов.
 * Настроен для автоматического добавления токена авторизации и обработки ошибок.
 *
 * @type {import("axios").AxiosInstance}
 */
const api = axios.create({
  baseURL: BACKEND_URL,
})

/**
 * Перехватчик запросов. Добавляет токен авторизации в заголовок, если он доступен.
 */
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem(JWT_STORAGE_KEY)
    if (token) {
      config.headers[AUTHORIZATION_HEADER] = BEARER_PREFIX + token
    }
    return config
  },
  (error) => {
    // Обработка ошибок запроса (например, нет сети)
    console.error('Ошибка запроса Axios:', error)
    return Promise.reject(error)
  },
)

/**
 * Перехватчик ответов. Обрабатывает ошибки ответов от сервера.
 * В случае ошибки 401 (Unauthorized) перенаправляет пользователя на страницу входа и очищает данные авторизации.
 * Обрабатывает ошибки клиента (4xx) и сервера (5xx).
 */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Обработка ошибок ответа (например, 401, 403, 500)
    if (error.response) {
      console.error('Ошибка ответа Axios:', error.response.data || error.message)
      const status = error.response.status
      if (status === 401) {
        // Использование useStore() внутри перехватчика, чтобы избежать проблем с инициализацией Pinia
        const store = useStore()
        // Если 401 (Unauthorized), перенаправляем на страницу входа, предварительно очистив данные авторизации
        store.logout()
        // Редирект лучше всего обрабатывать в самом действии logout в store,
        // чтобы избежать циклических зависимостей с router.
        // Например, в store: this.router.push('/login')
      } else if (status >= 400 && status < 500) {
        // Обработка ошибок клиента (4xx), например, показ уведомления об ошибке
        // можно использовать ElMessage, Notification или любой другой механизм уведомлений
      } else if (status >= 500) {
        // Обработка ошибок сервера (5xx), например, показ уведомления об ошибке
      }
    } else if (error.request) {
      console.error('Ошибка запроса Axios: Нет ответа от сервера.', error.request)
    }
    return Promise.reject(error) //  Важно: возвращаем Promise.reject для корректной обработки ошибок в вызывающем коде.
  },
)

export default api
