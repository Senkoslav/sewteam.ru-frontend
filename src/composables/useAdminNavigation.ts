import { ref, computed, watch } from 'vue'
import { navigationService, type AdminNavItem } from '@/services/navigationService'
import { useNotifications } from '@/composables/useNotifications'
import { useStore } from '@/stores/store'
import { storeToRefs } from 'pinia'

/**
 * Composable для управления навигацией в панели администратора.
 * Инкапсулирует состояние и логику для получения, обновления и сохранения
 * порядка навигационных элементов.
 * @returns {object} Объект с состоянием и методами для управления навигацией.
 */
export function useAdminNavigation() {
  // Dependencies
  const store = useStore()
  const { showNotification } = useNotifications()
  const { _allNavigationItems: storeAdminNavItems, isAuthenticated } = storeToRefs(store)

  // State
  /**
   * Реактивный массив, содержащий элементы навигации для админ-панели.
   * @type {import('vue').Ref<AdminNavItem[]>}
   */
  const adminNavItems = ref<AdminNavItem[]>([])
  /**
   * Карта для хранения исходного состояния каждого элемента для отслеживания изменений.
   * Ключ - ID элемента, значение - объект AdminNavItem.
   * @type {Map<number, AdminNavItem>}
   */
  const originalItemsMap = new Map<number, AdminNavItem>()
  /**
   * JSON-строка с исходным порядком маршрутов для отслеживания изменений порядка.
   * @type {import('vue').Ref<string>}
   */
  const originalOrderJSON = ref('[]')

  /**
   * Хранит `route` элемента, который в данный момент сохраняется. Null, если ничего не сохраняется.
   * @type {import('vue').Ref<string | null>}
   */
  const savingItemRoute = ref<string | null>(null)
  /**
   * Флаг, указывающий на процесс сохранения общего порядка элементов.
   * @type {import('vue').Ref<boolean>}
   */
  const isOrderSaving = ref(false)

  // Computed properties
  /**
   * Вычисляемое свойство, указывающее, изменился ли порядок элементов.
   * @type {import('vue').ComputedRef<boolean>}
   */
  const isOrderChanged = computed(
    () => JSON.stringify(adminNavItems.value.map((item) => item.route)) !== originalOrderJSON.value,
  )

  /**
   * Вычисляемое свойство, указывающее, сохраняется ли в данный момент какой-либо из элементов.
   * @type {import('vue').ComputedRef<boolean>}
   */
  const isAnyItemSaving = computed(() => savingItemRoute.value !== null)

  // Methods
  /**
   * Проверяет, сохраняется ли в данный момент конкретный элемент.
   * @param {string} route - Маршрут элемента для проверки.
   * @returns {boolean}
   */
  const isItemSaving = (route: string) => savingItemRoute.value === route

  /**
   * Проверяет, есть ли у элемента несохраненные изменения (в названии или статусе).
   * @param {AdminNavItem} item - Элемент для проверки.
   * @returns {boolean} `true`, если есть несохраненные изменения.
   */
  const hasUnsavedChanges = (item: AdminNavItem): boolean => {
    const originalItem = originalItemsMap.get(item.id)
    if (!originalItem) return false
    return originalItem.title !== item.title || originalItem.enabled !== item.enabled
  }

  /**
   * Отменяет изменения для элемента, возвращая его к последнему сохраненному состоянию из `originalItemsMap`.
   * @param {AdminNavItem} item - Элемент, для которого нужно отменить изменения.
   */
  function revertItemChanges(item: AdminNavItem) {
    const originalItem = originalItemsMap.get(item.id)
    if (originalItem) {
      const index = adminNavItems.value.findIndex((i) => i.id === item.id)
      if (index !== -1) {
        adminNavItems.value[index] = { ...originalItem }
      }
    }
  }

  /**
   * Сохраняет изменения для отдельного элемента навигации на сервере.
   * @param {AdminNavItem} item - Элемент для сохранения.
   */
  async function saveItem(item: AdminNavItem) {
    savingItemRoute.value = item.route
    try {
      const updatedItem = await navigationService.updateItem(item)
      originalItemsMap.set(updatedItem.id, { ...updatedItem })
      await store.fetchNavigationItems() // Обновляем данные в store
      showNotification(`Элемент "${item.title}" сохранен!`, 'success')
      await store.fetchNavigationItems()
    } catch (error) {
      showNotification('Ошибка при сохранении элемента.', 'error')
      revertItemChanges(item)
      console.error(error)
    } finally {
      savingItemRoute.value = null
    }
  }

  /**
   * Сохраняет новый порядок элементов навигации на сервере.
   */
  async function saveOrder() {
    isOrderSaving.value = true
    try {
      const newOrder = adminNavItems.value.map((item) => item.route)
      await navigationService.updateOrder(newOrder)
      await store.fetchNavigationItems() // Обновляем данные в store
      showNotification('Порядок меню успешно сохранен!', 'success')
      originalOrderJSON.value = JSON.stringify(newOrder)
      await store.fetchNavigationItems()
    } catch (error) {
      showNotification('Ошибка при сохранении порядка.', 'error')
      console.error(error)
    } finally {
      isOrderSaving.value = false
    }
  }

  /**
   * Синхронизирует локальное состояние (которое можно редактировать)
   * с состоянием из Pinia store.
   */
  function syncLocalStateFromStore() {
    const items = storeAdminNavItems.value
    if (items) {
      // Глубокое копирование, чтобы изменения в UI не затрагивали store до сохранения
      adminNavItems.value = JSON.parse(JSON.stringify(items))
      originalItemsMap.clear()
      items.forEach((item) => originalItemsMap.set(item.id, { ...item }))
      originalOrderJSON.value = JSON.stringify(items.map((item) => item.route))
    } else {
      adminNavItems.value = []
      originalItemsMap.clear()
      originalOrderJSON.value = '[]'
    }
  }

  /**
   * Отслеживает состояние аутентификации и данные из store.
   */
  watch(isAuthenticated, (isAuth) => {
    // Загружаем данные, если пользователь авторизован, а данных в store еще нет.
    if (isAuth && storeAdminNavItems.value === null) {
      store.fetchNavigationItems()
    }
  }, { immediate: true })

  watch(storeAdminNavItems, syncLocalStateFromStore, { immediate: true })

  /**
   * @property {import('vue').Ref<AdminNavItem[]>} adminNavItems - Список элементов навигации.
   * @property {import('vue').ComputedRef<boolean>} isOrderChanged - Флаг, указывающий на изменение порядка.
   * @property {import('vue').Ref<boolean>} isOrderSaving - Флаг процесса сохранения порядка.
   * @property {(route: string) => boolean} isItemSaving - Функция для проверки, сохраняется ли элемент.
   * @property {import('vue').ComputedRef<boolean>} isAnyItemSaving - Флаг, указывающий, что какой-либо элемент сохраняется.
   * @property {(item: AdminNavItem) => boolean} hasUnsavedChanges - Функция для проверки несохраненных изменений элемента.
   * @property {(item: AdminNavItem) => Promise<void>} saveItem - Функция сохранения элемента.
   * @property {() => Promise<void>} fetchNavigationItems - Функция для принудительного обновления списка элементов из store.
   * @property {() => Promise<void>} saveOrder - Функция сохранения порядка.
   */
  return {
    adminNavItems,
    isOrderChanged,
    isOrderSaving,
    isItemSaving,
    isAnyItemSaving,
    hasUnsavedChanges,
    saveItem,
    saveOrder,
    fetchNavigationItems: store.fetchNavigationItems, // Экспортируем действие из store
  }
}
