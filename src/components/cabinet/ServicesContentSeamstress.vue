<template>
  <OrderHistoryList :orders="orders" :chipOptions="chipOptions">
    <template #title>Заказы</template>
    <template #content>
      <div v-if="loading" class="loading-indicator">Загрузка...</div>
    </template>
  </OrderHistoryList>
</template>

<script setup lang="ts">
import OrderHistoryList from './OrderHistoryList.vue'
import { ref, onMounted, inject, onUnmounted } from 'vue'
import type { Order, ChipOption } from './types'
import type { AxiosInstance } from 'axios'
import { type Order as OrderBack } from '@/types/order'

const axios = inject<AxiosInstance>('axios')

const chipOptions = ref<ChipOption[]>([
  { value: 'all', label: 'Все заказы', color: 'primary', textColor: 'white', variant: 'tonal' },
  { value: 'Ожидает', label: 'Ожидает', color: 'green', variant: 'outlined' },
  { value: 'Ожидает оплаты', label: 'Ожидает оплаты', color: 'orange', variant: 'outlined' },
  { value: 'Оплачен', label: 'Оплачен', color: 'cyan', variant: 'outlined' },
  { value: 'В сборке', label: 'В сборке', color: 'blue', variant: 'outlined' },
  { value: 'В работе', label: 'В работе', color: 'blue', variant: 'outlined' },
  { value: 'Отправлен', label: 'Отправлен', color: 'purple', variant: 'outlined' },
  { value: 'Проверка', label: 'Проверка', color: 'orange', variant: 'outlined' },
])

const statusColorMap: Record<string, string> = {
  NEW: 'green',
  ACCEPTED: 'orange',
  PAID: 'cyan',
  COLLECTING: 'blue',
  SENT: 'purple',
  IN_PROGRESS: 'blue',
  CHECKING: 'purple',
  COMPLETED: 'primary',
  CANCELLED: 'red',
}

const statusValueMap: Record<string, string> = {
  NEW: 'Ожидает',
  ACCEPTED: 'Ожидает оплаты',
  PAID: 'Оплачен',
  COLLECTING: 'В сборке',
  SENT: 'Отправлен',
  IN_PROGRESS: 'В работе',
  CHECKING: 'Проверка',
  COMPLETED: 'Завершён',
  CANCELLED: 'Отменён',
}

const orders = ref<Order[]>([])
const loading = ref(false)

onMounted(async () => {
  startPolling()
  await fetchOrders()
})

onUnmounted(() => {
  stopPolling()
})

const pollingInterval = 5000 // Интервал опроса в миллисекундах
let pollingTimer: NodeJS.Timeout | string | number | undefined = undefined

const startPolling = () => {
  pollingTimer = setInterval(async () => {
    await fetchOrders()
  }, pollingInterval)
}

const stopPolling = () => {
  if (pollingTimer !== undefined) {
    clearInterval(pollingTimer)
    pollingTimer = undefined
  }
}

const fetchOrders = async () => {
  loading.value = true
  try {
    if (!axios) {
      console.error('Axios не внедрен')
      return
    }
    const response = await axios.get('/api/orders/seamstress')
    if (response.status !== 200) {
      throw new Error(`Ошибка при загрузке заказов: ${response.status}`)
    }
    orders.value = response.data
      .map((order: OrderBack) => ({
        ...order,
        date: new Date(order.orderDate).toLocaleString('ru-RU'),
        number: order.id.toString(),
        product: order.service || 'Услуга не указана',
        company: order.company || 'Не назначено',
        statusColor: statusColorMap[order.status] || 'gray',
        price: (() => {
          try {
            if (!order.additionalInfo) return 'Цена не указана'
            const additionalInfo = JSON.parse(order.additionalInfo)
            return additionalInfo.price ? `${additionalInfo.price} ₽` : 'Цена не указана'
          } catch {
            return 'Цена не указана'
          }
        })(),
      }))
      .map((order: Order) => ({
        ...order,
        status: statusValueMap[order.status] || order.status,
      }))
      .sort((a: Order, b: Order) => new Date(b.date).getTime() - new Date(a.date).getTime())
  } catch (error) {
    console.error('Ошибка при загрузке заказов:', error)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.loading-indicator {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 200px;
}
</style>
