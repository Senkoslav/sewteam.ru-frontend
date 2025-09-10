<template>
  <v-card class="delivery-calculator" elevation="2">
    <v-card-title class="delivery-title">
      <v-icon icon="mdi:mdi-truck-delivery" class="mr-2"></v-icon>
      Расчет доставки
    </v-card-title>
    
    <v-card-text>
      <v-form @submit.prevent="calculateDelivery">
        <v-row>
          <v-col cols="12">
            <v-text-field
              v-model="deliveryForm.fromAddress"
              label="Адрес отправления"
              variant="outlined"
              density="compact"
              prepend-inner-icon="mdi:mdi-map-marker"
              :rules="[(value) => !!value || 'Адрес отправления обязателен']"
              placeholder="Например: Москва, ул. Тверская, 1"
            ></v-text-field>
          </v-col>
          
          <v-col cols="12">
            <v-text-field
              v-model="deliveryForm.toAddress"
              label="Адрес доставки"
              variant="outlined"
              density="compact"
              prepend-inner-icon="mdi:mdi-map-marker-outline"
              :rules="[(value) => !!value || 'Адрес доставки обязателен']"
              placeholder="Например: Москва, ул. Арбат, 10"
            ></v-text-field>
          </v-col>
          
          <v-col cols="12" md="6">
            <v-text-field
              v-model="deliveryForm.senderName"
              label="Имя отправителя"
              variant="outlined"
              density="compact"
              prepend-inner-icon="mdi:mdi-account"
              :rules="[(value) => !!value || 'Имя отправителя обязательно']"
            ></v-text-field>
          </v-col>
          
          <v-col cols="12" md="6">
            <v-text-field
              v-model="deliveryForm.senderPhone"
              label="Телефон отправителя"
              variant="outlined"
              density="compact"
              prepend-inner-icon="mdi:mdi-phone"
              :rules="[(value) => !!value || 'Телефон отправителя обязателен']"
              placeholder="+7 (999) 123-45-67"
            ></v-text-field>
          </v-col>
          
          <v-col cols="12" md="6">
            <v-text-field
              v-model="deliveryForm.recipientName"
              label="Имя получателя"
              variant="outlined"
              density="compact"
              prepend-inner-icon="mdi:mdi-account-outline"
              :rules="[(value) => !!value || 'Имя получателя обязательно']"
            ></v-text-field>
          </v-col>
          
          <v-col cols="12" md="6">
            <v-text-field
              v-model="deliveryForm.recipientPhone"
              label="Телефон получателя"
              variant="outlined"
              density="compact"
              prepend-inner-icon="mdi:mdi-phone-outline"
              :rules="[(value) => !!value || 'Телефон получателя обязателен']"
              placeholder="+7 (999) 123-45-67"
            ></v-text-field>
          </v-col>
          
          <v-col cols="12">
            <v-textarea
              v-model="deliveryForm.comment"
              label="Комментарий к доставке (необязательно)"
              variant="outlined"
              density="compact"
              rows="2"
              prepend-inner-icon="mdi:mdi-comment-text-outline"
              placeholder="Дополнительные инструкции для курьера"
            ></v-textarea>
          </v-col>
        </v-row>
        
        <v-row class="mt-2">
          <v-col cols="12">
            <v-btn
              type="submit"
              color="primary"
              :loading="calculating"
              :disabled="!isFormValid"
              block
              prepend-icon="mdi:mdi-calculator"
            >
              Рассчитать стоимость доставки
            </v-btn>
          </v-col>
        </v-row>
      </v-form>
      
      <!-- Результаты расчета -->
      <v-divider v-if="deliveryOffers.length > 0" class="my-4"></v-divider>
      
      <div v-if="deliveryOffers.length > 0" class="delivery-results">
        <h4 class="mb-3">Варианты доставки:</h4>
        
        <v-card
          v-for="(offer, index) in deliveryOffers"
          :key="index"
          class="delivery-offer mb-3"
          :class="{ 'selected-offer': selectedOffer?.id === offer.id }"
          @click="selectOffer(offer)"
          variant="outlined"
        >
          <v-card-text>
            <v-row align="center">
              <v-col cols="8">
                <div class="offer-title">{{ offer.tariff_name || 'Курьерская доставка' }}</div>
                <div class="offer-details text-caption">
                  <v-icon icon="mdi:mdi-clock-outline" size="small" class="mr-1"></v-icon>
                  {{ formatDeliveryTime(offer.estimated_waiting) }}
                </div>
              </v-col>
              <v-col cols="4" class="text-right">
                <div class="offer-price">{{ formatPrice(offer.price) }} ₽</div>
                <v-radio
                  :model-value="selectedOffer?.id"
                  :value="offer.id"
                  color="primary"
                  hide-details
                ></v-radio>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
        
        <v-alert
          v-if="selectedOffer"
          type="info"
          variant="tonal"
          class="mt-3"
        >
          <template v-slot:prepend>
            <v-icon icon="mdi:mdi-information"></v-icon>
          </template>
          Выбран тариф: {{ selectedOffer.tariff_name || 'Курьерская доставка' }} 
          за {{ formatPrice(selectedOffer.price) }} ₽
        </v-alert>
      </div>
      
      <!-- Ошибка -->
      <v-alert
        v-if="error"
        type="error"
        variant="tonal"
        class="mt-3"
        closable
        @click:close="error = ''"
      >
        {{ error }}
      </v-alert>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import { reactive, ref, computed, inject } from 'vue'
import { notify } from '@kyvg/vue3-notification'
import { type AxiosInstance } from 'axios'

interface DeliveryOffer {
  id: string
  tariff_name: string
  price: number
  estimated_waiting: number
  currency: string
}

interface Props {
  serviceId: string
  serviceName: string
  servicePrice: number
}

const props = defineProps<Props>()

const emit = defineEmits<{
  deliverySelected: [offer: DeliveryOffer | null]
}>()

const axios = inject<AxiosInstance>('axios')

const calculating = ref(false)
const error = ref('')
const deliveryOffers = ref<DeliveryOffer[]>([])
const selectedOffer = ref<DeliveryOffer | null>(null)

const deliveryForm = reactive({
  fromAddress: '',
  toAddress: '',
  senderName: '',
  senderPhone: '',
  recipientName: '',
  recipientPhone: '',
  comment: ''
})

const isFormValid = computed(() => {
  return deliveryForm.fromAddress &&
         deliveryForm.toAddress &&
         deliveryForm.senderName &&
         deliveryForm.senderPhone &&
         deliveryForm.recipientName &&
         deliveryForm.recipientPhone
})

const calculateDelivery = async () => {
  if (!axios) {
    notify({ text: 'Ошибка: Сервис недоступен', type: 'error' })
    return
  }

  calculating.value = true
  error.value = ''
  deliveryOffers.value = []
  selectedOffer.value = null

  try {
    const deliveryRequest = {
      externalOrderId: `service-${props.serviceId}-${Date.now()}`,
      fromAddress: {
        fullAddress: deliveryForm.fromAddress
      },
      toAddress: {
        fullAddress: deliveryForm.toAddress
      },
      fromContact: {
        name: deliveryForm.senderName,
        phone: deliveryForm.senderPhone
      },
      toContact: {
        name: deliveryForm.recipientName,
        phone: deliveryForm.recipientPhone
      },
      items: [{
        name: props.serviceName,
        quantity: 1,
        cost: props.servicePrice,
        currency: 'RUB',
        weight: 1.0 // Примерный вес для услуги пошива
      }],
      comment: deliveryForm.comment,
      skipDoorToDoor: false,
      skipClientNotify: false
    }

    const response = await axios.post('/api/v1/delivery/estimate-price', deliveryRequest)
    
    if (response.data && response.data.offers) {
      // Преобразуем ответ API в формат, ожидаемый компонентом
      deliveryOffers.value = response.data.offers.map((offer: any) => ({
        id: offer.offerId || offer.offer_id,
        tariff_name: offer.taxiClass === 'courier' ? 'Курьерская доставка' : 
                    offer.taxiClass === 'express' ? 'Экспресс доставка' : 'Доставка',
        price: Number(offer.price || offer.priceRaw || 0),
        estimated_waiting: offer.estimatedWaiting || offer.estimated_waiting || 60,
        currency: offer.currencyCode || offer.currency_code || 'RUB'
      }))
      notify({ text: 'Расчет доставки выполнен успешно', type: 'success' })
    } else {
      error.value = 'Не удалось получить варианты доставки'
    }
  } catch (err: any) {
    console.error('Ошибка расчета доставки:', err)
    
    if (err.response?.status === 400) {
      error.value = 'Проверьте правильность введенных адресов'
    } else if (err.response?.status === 401) {
      error.value = 'Ошибка авторизации в службе доставки'
    } else if (err.response?.status >= 500) {
      error.value = 'Служба доставки временно недоступна'
    } else {
      error.value = err.response?.data?.message || 'Ошибка при расчете доставки'
    }
    
    notify({ text: error.value, type: 'error' })
  } finally {
    calculating.value = false
  }
}

const selectOffer = (offer: DeliveryOffer) => {
  selectedOffer.value = offer
  emit('deliverySelected', offer)
}

const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('ru-RU').format(price)
}

const formatDeliveryTime = (minutes: number): string => {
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

// Экспортируем данные для родительского компонента
defineExpose({
  deliveryForm,
  selectedOffer,
  calculateDelivery
})
</script>

<style scoped>
.delivery-calculator {
  border-radius: 16px;
}

.delivery-title {
  color: var(--Text_Color, #00312d);
  font-family: Poppins;
  font-size: 1.25rem;
  font-weight: 500;
}

.delivery-offer {
  cursor: pointer;
  transition: all 0.2s ease;
  border-radius: 12px;
}

.delivery-offer:hover {
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.selected-offer {
  border-color: var(--Button_Color, #3a7817) !important;
  background-color: rgba(58, 120, 23, 0.05);
}

.offer-title {
  font-weight: 500;
  color: var(--Text_Color, #00312d);
}

.offer-details {
  color: #666;
  margin-top: 4px;
}

.offer-price {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--Button_Color, #3a7817);
}

.delivery-results {
  margin-top: 1rem;
}
</style>