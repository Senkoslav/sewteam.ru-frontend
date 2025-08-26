import { useStore } from '@/stores/store'
import type { AxiosInstance, AxiosError } from 'axios'
import { inject, ref } from 'vue'
import { notify } from '@kyvg/vue3-notification'
import { useRouter } from 'vue-router'

/**
 * Компонуемый объект для выполнения выхода пользователя из системы.
 *
 * @returns {object} Объект, содержащий функцию `logout` для выхода и
 *                  флаг `isLoading`, указывающий на состояние загрузки.
 */
export function useLogout() {
  /**
   * Хранилище состояния приложения.
   */
  const store = useStore()
  /**
   * Флаг, указывающий на состояние загрузки во время выполнения выхода.
   * @type {Ref<boolean>}
   */
  const isLoading = ref(false)
  /**
   * Экземпляр Axios для выполнения HTTP-запросов. Внедряется извне.
   * @type {AxiosInstance}
   */
  const axios = inject<AxiosInstance>('axios')
  /**
   * Роутер Vue для перенаправления пользователя.
   */
  const router = useRouter()

  /**
   * Асинхронная функция для выполнения выхода пользователя.
   * Отправляет POST-запрос на `/auth/logout`, обрабатывает ошибки и
   * перенаправляет пользователя на главную страницу после успешного выхода.
   */
  const logout = async () => {
    isLoading.value = true
    try {
      if (!axios) {
        notify({ type: 'error', text: 'Ошибка: Axios не внедрён!' })
        return
      }
      await axios.post('/auth/logout', null, { timeout: 3000 })
    } catch (err: unknown) {
      handleApiError(err as AxiosError<ErrorResponse>)
    } finally {
      store.logout()
      isLoading.value = false
      router.push('/') //  Редирект после выхода
    }
  }

  /**
   * Интерфейс для ответа об ошибке от API.
   */
  interface ErrorResponse {
    /**
     * Сообщение об ошибке.
     * @type {string}
     */
    message: string
  }

  /**
   * Обрабатывает ошибки API, выводя уведомления об ошибках.
   *
   * @param {AxiosError<ErrorResponse>} error Объект ошибки Axios.
   */
  const handleApiError = (error: AxiosError<ErrorResponse>) => {
    console.error('Ошибка выхода:', error)
    if (error.code === 'ECONNABORTED') {
      notify({ type: 'error', text: 'Время ожидания истекло.' })
    } else if (error.response) {
      const errorMessage = error?.response?.data?.message ?? 'Ошибка сервера. Попробуйте позже.'
      notify({ type: 'error', text: errorMessage })
    } else if (error.request) {
      notify({ type: 'error', text: 'Ошибка сети. Проверьте подключение к интернету.' })
    } else {
      notify({ type: 'error', text: 'Ошибка приложения. Попробуйте позже.' })
    }
  }

  return { logout, isLoading }
}
