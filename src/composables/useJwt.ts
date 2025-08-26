import { ref, computed, onMounted, watch } from 'vue'
import { useStore } from '@/stores/store'
import { jwtDecode } from 'jwt-decode'
import type { RouteLocationRaw } from 'vue-router'
import { useRouter } from 'vue-router'
import { notify } from '@kyvg/vue3-notification'

/**
 * Интерфейс для полезной нагрузки JWT.
 * Определяет структуру данных, содержащихся в токене JWT.
 */
interface JwtPayload {
  /**
   * Имя пользователя или другой идентификатор, закодированный в JWT.
   * @type {string}
   */
  sub: string
  // Другие поля JWT...
}

/**
 * Компонуемый объект для работы с JWT (JSON Web Token).
 *
 * @returns {object} Объект, содержащий имя пользователя,
 *                  вычисляемое свойство `isNotLoggedIn` для проверки статуса входа
 *                  и функцию `redirectToLogin`.
 */
export function useJwt() {
  const store = useStore()
  const route = useRouter()
  /**
   * Имя пользователя, извлеченное из JWT.
   * @type {Ref<string>}
   */
  const userName = ref('')
  /**
   * Вычисляемое свойство, указывающее, что пользователь не вошел в систему.
   * Истинно, если JWT отсутствует.
   * @type {ComputedRef<boolean>}
   */
  const isNotLoggedIn = computed(() => !store.jwt)

  /**
   * Перенаправляет пользователя на страницу входа с сообщением об ошибке.
   *
   * @param {string} message Сообщение об ошибке для отображения.
   * @param {RouteLocationRaw} [redirectTo='/login'] Маршрут для перенаправления (по умолчанию /login).
   */
  const redirectToLogin = (message: string, redirectTo: RouteLocationRaw = '/login') => {
    notify({ text: message, type: 'error' })
    setTimeout(() => {
      route.push(redirectTo)
    }, 1500)
  }

  /**
   * Декодирует JWT и устанавливает имя пользователя.
   * В случае ошибки декодирования выводит сообщение об ошибке и перенаправляет на страницу входа.
   */
  const decodeJwt = () => {
    if (store.jwt) {
      try {
        const decodedJWT = jwtDecode<JwtPayload>(store.jwt)
        userName.value = decodedJWT.sub || 'Имя' // Используем 'Имя' как запасной вариант, если 'sub' отсутствует
      } catch (error: unknown) {
        if (error instanceof Error) {
          console.error('Ошибка декодирования JWT:', error.message)
          redirectToLogin('Ошибка декодирования JWT. Пожалуйста, войдите снова.')
        } else {
          console.error('Неизвестная ошибка:', error)
          redirectToLogin('Неизвестная ошибка авторизации. Пожалуйста, войдите снова.')
        }
        userName.value = 'Ошибка'
      }
    } else {
      userName.value = ''
    }
  }

  onMounted(decodeJwt)

  watch(() => store.jwt, decodeJwt)

  return { userName, isNotLoggedIn, redirectToLogin }
}
