import { defineStore } from 'pinia'
import * as constants from '@/constants'
import { mainNavItems as mockNavItems, type NavItem } from '@/config/navigation'
import api from '@/api/axios'
import { navigationService, type AdminNavItem } from '@/services/navigationService'
import type { UserRegistrationDto } from '@/types/user'

/**
 * @interface State
 * @description Определяет структуру состояния хранилища Pinia.
 */
interface State {
  /** @property {string | null} jwt - JWT токен для аутентификации. */
  jwt: string | null
  /** @property {string | null} userName - Имя пользователя. */
  userName: string | null
  /** @property {string | null} userEmail - Email пользователя. */
  userEmail: string | null
  /** @property {string | null} userPhone - Телефон пользователя. */
  userPhone: string | null
  /** @property {boolean} isAuthenticated - Флаг, указывающий, аутентифицирован ли пользователь. */
  isAuthenticated: boolean
  /** @property {UserRegistrationDto | null} userData - Полные данные пользователя. */
  userData: UserRegistrationDto | null
  /** @property {AdminNavItem[] | null} _allNavigationItems - Все пункты меню, включая отключенные (для админ-панели). */
  _allNavigationItems: AdminNavItem[] | null
  /** @property {number | null} lastBalanceUpdateTime - Временная метка последнего обновления баланса. */
  lastBalanceUpdateTime: number | null
}

/**
 * Главное хранилище Pinia для управления состоянием приложения.
 * Включает в себя данные аутентификации, информацию о пользователе и другие глобальные состояния.
 */
export const useStore = defineStore('main', {
  state: (): State => ({
    jwt: localStorage.getItem(constants.JWT_STORAGE_KEY),
    userName: localStorage.getItem(constants.USER_NAME_STORAGE_KEY),
    userEmail: localStorage.getItem(constants.USER_EMAIL_STORAGE_KEY),
    userPhone: localStorage.getItem(constants.USER_PHONE_STORAGE_KEY),
    isAuthenticated: !!localStorage.getItem(constants.JWT_STORAGE_KEY),
    userData: null,
    _allNavigationItems: null,
    lastBalanceUpdateTime: Date.now(),
  }),
  getters: {
    /**
     * Возвращает отфильтрованный список пунктов меню для публичного отображения (только включенные).
     */
    navigationItems(): NavItem[] {
      return this._allNavigationItems?.filter((item) => item.enabled).map(({ title, route }) => ({ title, route })) ?? []
    },
  },
  actions: {
    /**
     * Устанавливает JWT токен в состояние и localStorage.
     * @param {string} jwt - JWT токен.
     */
    setJwt(jwt: string) {
      this.jwt = jwt
      localStorage.setItem(constants.JWT_STORAGE_KEY, jwt)
      this.isAuthenticated = true
    },
    /**
     * Устанавливает имя пользователя в состояние и localStorage.
     * @param {string} userName - Имя пользователя.
     */
    setUserName(userName: string) {
      this.userName = userName
      localStorage.setItem(constants.USER_NAME_STORAGE_KEY, userName)
    },
    /**
     * Устанавливает email пользователя в состояние и localStorage.
     * @param {string} userEmail - Email пользователя.
     */
    setUserEmail(userEmail: string) {
      this.userEmail = userEmail
      localStorage.setItem(constants.USER_EMAIL_STORAGE_KEY, userEmail)
    },
    /**
     * Устанавливает телефон пользователя в состояние и localStorage.
     * @param {string} userPhone - Телефон пользователя.
     */
    setUserPhone(userPhone: string) {
      this.userPhone = userPhone
      localStorage.setItem(constants.USER_PHONE_STORAGE_KEY, userPhone)
    },
    /**
     * Устанавливает полные данные пользователя в состояние.
     * @param {UserRegistrationDto} userData - Объект с данными пользователя.
     */
    setUserData(userData: UserRegistrationDto) {
      this.userData = userData
      // You can choose to store specific parts of userData in localStorage if needed
      // For example:
      // localStorage.setItem('userData', JSON.stringify(userData));
    },
    /**
     * Загружает данные текущего пользователя с сервера.
     */
    async fetchUserData() {
      if (this.userData) return // Не загружать, если данные уже есть
      try {
        const response = await api.get('/api/me')
        this.setUserData(response.data)
      } catch (error) {
        console.error('Не удалось загрузить данные пользователя:', error)
        // При ошибке (например, 401), перехватчик axios должен обработать выход
      }
    },
    /**
     * Загружает пункты навигационного меню с сервера.
     * Этот метод является единой точкой для получения всех навигационных данных.
     */
    async fetchNavigationItems() {
      try {
        const data = await navigationService.getItems()
        if (Array.isArray(data)) {
          this._allNavigationItems = data
        } else {
          console.error('API for navigation items returned non-array data:', data)
          this._allNavigationItems = null
        }
      } catch (error) {
        console.error('Не удалось загрузить пункты меню:', error)
        this._allNavigationItems = null
      }
    },
    /**
     * Выполняет выход пользователя из системы.
     * Очищает все данные сессии из состояния и localStorage.
     */
    logout() {
      this.jwt = null
      this.userName = null
      this.userEmail = null
      this.userPhone = null
      this.isAuthenticated = false
      this.userData = null,
      this._allNavigationItems = null
      localStorage.removeItem(constants.JWT_STORAGE_KEY)
      localStorage.removeItem(constants.USER_NAME_STORAGE_KEY)
      localStorage.removeItem(constants.USER_EMAIL_STORAGE_KEY)
      localStorage.removeItem(constants.USER_PHONE_STORAGE_KEY)
    },
    /**
     * Обновляет временную метку последнего обновления баланса.
     * Используется для принудительного обновления компонентов, отображающих баланс.
     */
    triggerBalanceUpdate() {
      this.lastBalanceUpdateTime = Date.now();
    },
  },
})
