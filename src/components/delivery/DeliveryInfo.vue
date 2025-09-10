<template>
  <v-card v-if="deliveryInfo" class="delivery-info-card" elevation="1">
    <v-card-title class="delivery-info-title">
      <v-icon icon="mdi:mdi-truck-delivery" class="mr-2"></v-icon>
      Информация о доставке
    </v-card-title>
    
    <v-card-text>
      <v-row>
        <v-col cols="12" md="6">
          <div class="info-section">
            <h4 class="section-title">Отправитель</h4>
            <div class="info-item">
              <v-icon icon="mdi:mdi-account" size="small" class="mr-2"></v-icon>
              {{ deliveryInfo.deliveryForm?.senderName }}
            </div>
            <div class="info-item">
              <v-icon icon="mdi:mdi-phone" size="small" class="mr-2"></v-icon>
              {{ deliveryInfo.deliveryForm?.senderPhone }}
            </div>
            <div class="info-item">
              <v-icon icon="mdi:mdi-map-marker" size="small" class="mr-2"></v-icon>
              {{ deliveryInfo.deliveryForm?.fromAddress }}
            </div>
          </div>
        </v-col>
        
        <v-col cols="12" md="6">
          <div class="info-section">
            <h4 class="section-title">Получатель</h4>
            <div class="info-item">
              <v-icon icon="mdi:mdi-account-outline" size="small" class="mr-2"></v-icon>
              {{ deliveryInfo.deliveryForm?.recipientName }}
            </div>
            <div class="info-item">
              <v-icon icon="mdi:mdi-phone-outline" size="small" class="mr-2"></v-icon>
              {{ deliveryInfo.deliveryForm?.recipientPhone }}
            </div>
            <div class="info-item">
              <v-icon icon="mdi:mdi-map-marker-outline" size="small" class="mr-2"></v-icon>
              {{ deliveryInfo.deliveryForm?.toAddress }}
            </div>
          </div>
        </v-col>
      </v-row>
      
      <v-divider class="my-3"></v-divider>
      
      <v-row>
        <v-col cols="12" md="6">
          <div class="delivery-tariff">
            <h4 class="section-title">Тариф доставки</h4>
            <div class="tariff-name">{{ deliveryInfo.offer?.tariff_name || 'Курьерская доставка' }}</div>
            <div class="tariff-price">{{ formatPrice(deliveryInfo.offer?.price) }} ₽</div>
          </div>
        </v-col>
        
        <v-col cols="12" md="6">
          <div class="delivery-time">
            <h4 class="section-title">Время доставки</h4>
            <div class="time-estimate">
              <v-icon icon="mdi:mdi-clock-outline" size="small" class="mr-2"></v-icon>
              {{ formatDeliveryTime(deliveryInfo.offer?.estimated_waiting) }}
            </div>
          </div>
        </v-col>
      </v-row>
      
      <div v-if="deliveryInfo.deliveryForm?.comment" class="mt-3">
        <h4 class="section-title">Комментарий</h4>
        <div class="comment-text">{{ deliveryInfo.deliveryForm.comment }}</div>
      </div>
      
      <!-- Кнопка создания доставки для швеи -->
      <div v-if="showCreateButton && canCreateDelivery" class="mt-4">
        <v-btn
          color="primary"
          :loading="creating"
          @click="createDelivery"
          prepend-icon="mdi:mdi-truck-plus"
        >
          Создать заказ доставки
        </v-btn>
      </div>
      
      <!-- Информация о созданной доставке -->
      <v-alert
        v-if="deliveryId"
        type="success"
        variant="tonal"
        class="mt-3"
      >
        <template v-slot:prepend>
          <v-icon icon="mdi:mdi-check-circle"></v-icon>
        </template>
        Заказ доставки создан. ID: {{ deliveryId }}
      </v-alert>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import { ref, computed, inject } from 'vue'
import { notify } from '@kyvg/vue3-notification'
import { type AxiosInstance } from 'axios'

interface DeliveryInfo {
  offer: {
    id: string
    tariff_name: string
    price: number
    estimated_waiting: number
    currency: string
  }
  deliveryForm: {
    fromAddress: string
    toAddress: string
    senderName: string
    senderPhone: string
    recipientName: string
    recipientPhone: string
    comment?: string
  }
}

interface Props {
  deliveryInfo: DeliveryInfo | null
  orderId: number
  orderStatus: string
  showCreateButton?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  showCreateButton: false
})

const axios = inject<AxiosInstance>('axios')

const creating = ref(false)
const deliveryId = ref<string | null>(null)

const canCreateDelivery = computed(() => {
  return props.orderStatus === 'ACCEPTED' || props.orderStatus === 'PAID'
})

const createDelivery = async () => {
  if (!axios || !props.deliveryInfo) {
    notify({ text: 'Ошибка: Недостаточно данных для создания доставки', type: 'error' })
    return
  }

  creating.value = true

  try {
    const response = await axios.post(`/api/v1/delivery/create-for-order/${props.orderId}`)
    
    if (response.data && response.data.id) {
      deliveryId.value = response.data.id
      notify({ text: 'Заказ доставки успешно создан', type: 'success' })
    } else {
      notify({ text: 'Заказ доставки создан, но ID не получен', type: 'info' })
    }
  } catch (err: any) {
    console.error('Ошибка создания доставки:', err)
    notify({ 
      text: err.response?.data?.message || 'Ошибка при создании заказа доставки', 
      type: 'error' 
    })
  } finally {
    creating.value = false
  }
}

const formatPrice = (price: number): string => {
  if (!price) return '0'
  return new Intl.NumberFormat('ru-RU').format(price)
}

const formatDeliveryTime = (minutes: number): string => {
  if (!minutes) return 'Не указано'
  
  if (minutes < 60) {
    return `${minutes} мин`
  }
  const hours = Math.floor(minutes / 60)
  const remainingMinutes = minutes % 60
  if (remainingMinutes === 0) {
    return `${hours} ч`
  }
  return `${hours} ч ${remainingMinutes} мин`
}
</script>

<style scoped>
.delivery-info-card {
  border-radius: 16px;
  margin-bottom: 1rem;
}

.delivery-info-title {
  color: var(--Text_Color, #00312d);
  font-family: Poppins;
  font-size: 1.25rem;
  font-weight: 500;
}

.info-section {
  margin-bottom: 1rem;
}

.section-title {
  color: var(--Text_Color, #00312d);
  font-size: 1rem;
  font-weight: 500;
  margin-bottom: 0.5rem;
}

.info-item {
  display: flex;
  align-items: center;
  margin-bottom: 0.25rem;
  color: #666;
  font-size: 0.9rem;
}

.delivery-tariff {
  text-align: center;
}

.tariff-name {
  font-weight: 500;
  color: var(--Text_Color, #00312d);
  margin-bottom: 0.25rem;
}

.tariff-price {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--Button_Color, #3a7817);
}

.delivery-time {
  text-align: center;
}

.time-estimate {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #666;
  font-size: 0.9rem;
}

.comment-text {
  background-color: #f5f5f5;
  padding: 0.75rem;
  border-radius: 8px;
  color: #666;
  font-style: italic;
}
</style>