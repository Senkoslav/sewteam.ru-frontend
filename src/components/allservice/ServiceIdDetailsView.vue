<template>
  <div v-if="loading">Загрузка...</div>
  <div v-else-if="myServiceData">
    <ServiceIdDetails :service="myServiceData" />
    <ServiceOrder
      :serviceId="props.serviceId"
      :title="orderTitle"
      :price="myServiceData.price"
      :deliveryTime="myServiceData.leadTime"
      :description="myServiceData.description"
      :seamstress="orderSeamstress"
    />
    <SewingWithAiFaq />
  </div>
  <div v-else-if="error">Ошибка: {{ error }}</div>
  <div v-else>Данные не найдены.</div>
</template>

<script setup lang="ts">
import ServiceIdDetails from '@/components/allservice/ServiceIdDetails.vue'
import ServiceOrder from '@/components/allservice/ServiceOrder.vue'
import SewingWithAiFaq from '@/components/sewing-with-ai/SewingWithAiFaq.vue'
import { ref, onMounted, inject } from 'vue'
import { notify } from '@kyvg/vue3-notification'
import { type Service } from '@/types/services'
import type { AxiosInstance } from 'axios'
import { AxiosError } from 'axios'

const axios = inject<AxiosInstance>('axios')

const emit = defineEmits<{
  (e: 'showError', value: string): void
}>()

const props = defineProps({
  serviceId: {
    type: String,
    required: true,
  },
})

console.log('ServiceIdDetailsView started: ', props.serviceId)

const myServiceData = ref<Service>()

const loading = ref(false)
const error = ref<string | null>(null)

onMounted(async () => {
  loading.value = true
  error.value = null
  if (!props.serviceId) {
    emit('showError', 'Неверный или отсутствующий id услуги.')
    loading.value = false
    return
  }
  try {
    console.log('serviceId: ', props.serviceId)
    const response = await axios?.get('/api/services/' + props.serviceId)
    if (!response) {
      throw new Error('Ошибка получения данных')
    }
    console.log('response.data: ', response.data)
    myServiceData.value = response.data as Service

    // Извлечение цены из priceRange
    myServiceData.value.price = (() => {
      const range = myServiceData.value.priceRange // priceRange имеет тип string | undefined
      if (typeof range === 'string') {
        const trimmedRange = range.trim() // Удаляем пробелы по краям
        if (trimmedRange !== '') {
          // Если строка не пуста после trim
          const pricePart = trimmedRange.split(' ')[0] // Берем часть до первого пробела
          const numValue = parseInt(pricePart, 10) // Пытаемся преобразовать в число
          return isNaN(numValue) ? undefined : numValue // Возвращаем число или undefined
        }
      }
      return undefined // Возвращаем undefined, если priceRange не строка или пуст
    })()

    myServiceData.value.fields = [
      // { name: 'Длина', label: 'Максимальная длина подворота 10 см.', type: 'number' },
      // { name: 'Шов', label: 'Прямой шов, нитки в цвет ткани.', type: 'number' },
      // {
      //   name: 'Требования',
      //   label: 'Чистые брюки с отглаженными штанинами, точное измерение длины.',
      //   type: 'text',
      // },
    ]
  } catch (err) {
    if (axios && err instanceof AxiosError && err.response) {
      error.value = err.response.data || 'Ошибка при загрузке данных.'
      console.error(error.value)
    } else {
      error.value = 'Ошибка сети или приложения.'
      console.error(error.value)
    }
  }

  console.log('myServiceData: ', myServiceData.value)
  loading.value = false
})

const orderTitle = 'Закажите работу'
const orderSeamstress = ''
</script>
