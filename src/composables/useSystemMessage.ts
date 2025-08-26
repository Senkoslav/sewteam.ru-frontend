import { inject } from 'vue'
import { type AxiosInstance } from 'axios'

export function useSystemMessage() {
  const axios = inject<AxiosInstance>('axios')

  const sendSystemMessage = async (orderId: number, messageText: string) => {
    if (!axios) {
      console.error('Axios не внедрен')
      return
    }
    try {
      await axios.post(`/api/messages`, {
        orderId: orderId,
        text: messageText,
        userName: 'Система', // Или другое имя для системных сообщений
        userId: null, // Указываем, что сообщение системное
      })
    } catch (error) {
      console.error('Ошибка при отправке системного сообщения:', error)
    }
  }

  return { sendSystemMessage }
}
