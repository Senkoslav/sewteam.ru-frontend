import { ref } from 'vue'

/**
 * Компосабл для управления уведомлениями (snackbar).
 */
export function useNotifications() {
  const snackbar = ref(false)
  const snackbarText = ref('')
  const snackbarColor = ref<'success' | 'error' | string>('success')

  /**
   * Показывает уведомление.
   * @param {string} text - Текст уведомления.
   * @param {'success' | 'error'} color - Цвет уведомления.
   */
  function showNotification(text: string, color: 'success' | 'error' = 'success') {
    snackbarText.value = text
    snackbarColor.value = color
    snackbar.value = true
  }

  return {
    snackbar,
    snackbarText,
    snackbarColor,
    showNotification,
  }
}
