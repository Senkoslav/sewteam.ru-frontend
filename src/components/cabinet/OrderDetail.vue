<template>
  <v-container fluid class="cabinet-container pa-0">
    <div class="order-detail-header ps-4">Заказы</div>
    <v-card class="order-detail-card pa-0 ma-0" elevation="0" v-if="order">
      <v-card-title class="d-flex align-center px-0">
        <v-btn variant="text" icon="mdi:mdi-arrow-left" @click="goBack" class="mr-2"></v-btn>
        <div class="order-detail-subheader">Заказ № {{ order.id }}</div>
      </v-card-title>
      <v-card-text>
        <ProgressComponent :progress="orderProgress"></ProgressComponent>
        
        <!-- Информация о доставке -->
        <DeliveryInfo
          v-if="deliveryInfo"
          :delivery-info="deliveryInfo"
          :order-id="order.id"
          :order-status="order.status"
          :show-create-button="store.userData?.role === 'SEAMSTRESS' && !isOwnOrder"
        />
        
        <v-row>
          <v-col cols="12" md="6">
            <v-card class="seamstress-card px-4 py-6" elevation="0">
              <v-row>
                <v-col cols="12" md="8">
                  <v-alert :color="statusColor" class="alert-status mb-0 ms-4">
                    <span class="alert-text">{{ status }}</span>
                  </v-alert>
                  <v-alert
                    v-if="store.userData?.role === 'SEAMSTRESS' && isOwnOrder"
                    type="warning"
                    variant="tonal"
                    class="mt-2 ms-4"
                  >
                    Действия швеи для собственного заказа запрещены.
                  </v-alert>
                </v-col>
                <v-col cols="12" md="4">
                  <v-btn
                    v-if="
                      order.status !== 'CANCELLED' &&
                      order.status !== 'SENT' &&
                      order.status !== 'IN_PROGRESS' &&
                      order.status !== 'CHECKING' &&
                      order.status !== 'COMPLETED' &&
                      store.userData?.role === 'CLIENT'
                    "
                    @click="openCancelOrderDialog(order.id)"
                    size="x-large"
                    color="error"
                    class="me-4 mb-1"
                  >
                    <span class="cancel-btn-text">Отменить заказ</span>
                  </v-btn>

                  <DialogConfirmation
                    v-model="dialogCancelOrder"
                    title="Подтверждение отмены заказа"
                    text="Вы уверены, что хотите отменить этот заказ?"
                    confirm-text="Отменить заказ"
                    confirm-color="error"
                    @confirm="confirmCancelOrder"
                    @cancel="cancelCancelOrder"
                  />

                  <v-btn
                    v-if="order.status == 'PAID' && store.userData?.role === 'CLIENT'"
                    @click="openSendOrderDialog(order.id)"
                    size="x-large"
                    color="primary"
                    class="me-4"
                  >
                    <span class="cancel-btn-text">Отправить заказ</span>
                  </v-btn>

                  <DialogConfirmation
                    v-model="dialogSendOrder"
                    title="Подтверждение отправки заказа"
                    text="Вы уверены, что уже отправили этот заказ швее?"
                    confirm-text="Заказ отправлен"
                    confirm-color="primary"
                    @confirm="confirmSendOrder"
                    @cancel="cancelSendOrder"
                  />

                  <v-btn
                    v-if="order.status === 'NEW' && store.userData?.role === 'SEAMSTRESS' && !isOwnOrder"
                    @click="openAcceptOrderDialog(order.id)"
                    size="x-large"
                    color="primary"
                    class="me-4"
                  >
                    <span class="cancel-btn-text">Принять заказ</span>
                  </v-btn>

                  <DialogConfirmation
                    v-model="dialogAcceptOrder"
                    title="Подтверждение принятия заказа"
                    text="Вы уверены, что хотите принятия этот заказ?"
                    confirm-text="Принять заказ"
                    confirm-color="error"
                    @confirm="confirmAcceptOrder"
                    @cancel="cancelAcceptOrder"
                  />

                  <v-btn
                    v-if="order.status === 'ACCEPTED' && store.userData?.role === 'SEAMSTRESS' && !isOwnOrder"
                    @click="openRejectOrderDialog(order.id)"
                    size="x-large"
                    color="red"
                    class="me-4"
                  >
                    <span class="cancel-btn-text">Отказаться от заказа</span>
                  </v-btn>

                  <DialogConfirmation
                    v-model="dialogRejectOrder"
                    title="Подтверждение отказа от заказа"
                    text="Вы уверены, что хотите отказаться от этого заказа?"
                    confirm-text="Отказаться от заказа"
                    confirm-color="error"
                    @confirm="confirmRejectOrder"
                    @cancel="cancelRejectOrder"
                  />

                  <v-btn
                    v-if="order.status === 'SENT' && store.userData?.role === 'SEAMSTRESS' && !isOwnOrder"
                    @click="openTakeOrderDialog(order.id)"
                    size="x-large"
                    color="primary"
                    class="me-4"
                  >
                    <span class="cancel-btn-text">Взять в работу</span>
                  </v-btn>

                  <DialogConfirmation
                    v-model="dialogTakeOrder"
                    title="Подтверждение взятия заказа в работу"
                    text="Вы уверены, что хотите взять этот заказ в работу?"
                    confirm-text="Взять в работу"
                    confirm-color="primary"
                    @confirm="confirmTakeOrder"
                    @cancel="cancelTakeOrder"
                  />

                  <v-btn
                    v-if="order.status === 'IN_PROGRESS' && store.userData?.role === 'SEAMSTRESS' && !isOwnOrder"
                    @click="openSendToClientDialog(order.id)"
                    size="x-large"
                    color="primary"
                    class="me-4"
                  >
                    <span class="cancel-btn-text">Отправить клиенту</span>
                  </v-btn>

                  <DialogConfirmation
                    v-model="dialogSendToClient"
                    title="Подтверждение отправки клиенту"
                    text="Вы уверены, что завершили работу и готовы отправить заказ клиенту на проверку?"
                    confirm-text="Отправить клиенту"
                    confirm-color="primary"
                    @confirm="confirmSendToClient"
                    @cancel="cancelSendToClient"
                  />

                  <v-btn
                    v-if="order.status === 'CHECKING' && store.userData?.role === 'CLIENT'"
                    @click="openConfirmReceiptDialog(order.id)"
                    size="x-large"
                    color="primary"
                    class="me-4"
                  >
                    <span class="cancel-btn-text">Подтвердить получение</span>
                  </v-btn>

                  <DialogConfirmation
                    v-model="dialogConfirmReceipt"
                    title="Подтверждение получения заказа"
                    text="Вы уверены, что получили заказ и довольны результатом?"
                    confirm-text="Подтвердить"
                    confirm-color="primary"
                    @confirm="confirmReceipt"
                    @cancel="cancelConfirmReceipt"
                  />
                </v-col>
              </v-row>
              <v-list lines="one">
                <v-list-item>
                  <v-list-item-title class="order-list-title">Услуга</v-list-item-title>
                  <v-list-item-subtitle class="order-list-subtitle">{{
                    title
                  }}</v-list-item-subtitle>
                </v-list-item>
                <v-list-item>
                  <v-list-item-title class="order-list-title">Стоимость заказа</v-list-item-title>
                  <v-list-item-subtitle class="order-list-subtitle">{{
                    price
                  }}</v-list-item-subtitle>
                </v-list-item>
                <v-list-item>
                  <v-list-item-title class="order-list-title"
                    >Срок выполнения заказа</v-list-item-title
                  >
                  <v-list-item-subtitle class="order-list-subtitle">{{
                    completionTime
                  }}</v-list-item-subtitle>
                </v-list-item>
                <v-list-item>
                  <v-list-item-title class="order-list-title">Адрес</v-list-item-title>
                  <v-list-item-subtitle class="order-list-subtitle">{{
                    address
                  }}</v-list-item-subtitle>
                </v-list-item>
                <v-list-item>
                  <v-list-item-title class="order-list-title"
                    >Примечание к заказу</v-list-item-title
                  >
                  <v-list-item-subtitle class="order-list-subtitle">{{
                    note
                  }}</v-list-item-subtitle>
                </v-list-item>
              </v-list>
              <div class="order-list-subtitle ms-4">
                {{ remark }}
              </div>
              <v-btn color="primary" class="mt-4 ms-4" @click="viewPhotos"
                >Фотографии изделия</v-btn
              >
            </v-card>
          </v-col>

          <v-col cols="12" md="6">
            <v-card class="seamstress-card" elevation="0">
              <div v-if="order.providerId !== null">
                <v-card-title>
                  <v-row align="center">
                    <v-col cols="6">
                      <v-avatar size="50" class="mr-2">
                        <v-img :src="seamstress.avatar" alt="Аватар швеи"></v-img>
                      </v-avatar>
                      {{ seamstress.name }}
                    </v-col>
                    <v-col cols="6" align="end">
                      <v-rating
                        v-model="seamstress.rating"
                        readonly
                        size="x-small"
                        color="#FFCC02"
                      ></v-rating>
                    </v-col>
                  </v-row>
                </v-card-title>
              </div>
              <v-card-text class="pt-0">
                <div v-if="messagesLoading">Loading messages...</div>
                <div v-else>
                  <v-list ref="chatList" class="chat-messages" :lines="false">
                    <v-list-item v-for="(message, index) in messages" :key="index">
                      <v-list-item-title>
                        <v-row>
                          <v-col cols="6"> {{ message.userName }}: </v-col>
                          <v-col cols="6" align="end">
                            <span class="message-date">
                              {{ new Date(message.messageDate).toLocaleString() }}
                            </span>
                          </v-col>
                        </v-row>
                      </v-list-item-title>
                      <v-list-item-subtitle class="message-text">{{
                        message.text
                      }}</v-list-item-subtitle>
                    </v-list-item>
                  </v-list>
                </div>

                <v-textarea
                  v-model="newMessage"
                  label="Введите сообщение"
                  variant="outlined"
                  append-inner-icon="mdi:mdi-send"
                  @click:append-inner="sendMessage"
                  @keyup.enter="sendMessage"
                ></v-textarea>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, inject, onUnmounted, nextTick, watch, computed } from 'vue'
import { useRouter } from 'vue-router'
import { type Order } from '@/types/order'
import type { AxiosInstance } from 'axios'
import { useStore } from '@/stores/store'
import { type Service } from '@/types/services'
import { AxiosError } from 'axios'
import { notify } from '@kyvg/vue3-notification'
import { useSystemMessage } from '@/composables/useSystemMessage'
import { scrollChatListToBottom } from '@/utils/scroll'
import { storeToRefs } from 'pinia'
import DialogConfirmation from './DialogConfirmation.vue'
import ProgressComponent from './ProgressComponent.vue'
import DeliveryInfo from '@/components/delivery/DeliveryInfo.vue'

const sender = useSystemMessage()

const router = useRouter()
const store = useStore()

const { userData } = storeToRefs(store)

const props = defineProps<{
  orderNumber: string
}>()

const orderProgress = computed(() => {
  if (!order.value) {
    return 0
  }
  switch (order.value.status) {
    case 'NEW':
      return 1
    case 'ACCEPTED':
      return 2
    case 'PAID':
      return 3
    case 'COLLECTING':
      return 4
    case 'SENT':
      return 25
    case 'IN_PROGRESS':
      return 50
    case 'CHECKING':
      return 75
    case 'COMPLETED':
      return 100
    case 'CANCELLED':
      return 0
    // Для начальных статусов показываем небольшой прогресс
    default:
      return 5
  }
})

const axios = inject<AxiosInstance>('axios')

const order = ref<Order | null>(null)
const loading = ref(false)
const error = ref<string | null>(null)
const messagesLoading = ref(false)

const chatList = ref<HTMLDivElement | null>(null) // Добавлен ref для списка

const scrollToBottom = async () => {
  await nextTick() // Ждем обновления DOM
  scrollChatListToBottom(chatList.value)
}

// Собственный ли это заказ для текущего пользователя-швеи
const isOwnOrder = computed(() => {
  if (!order.value || !store.userData) return false
  return store.userData.role === 'SEAMSTRESS' && order.value.clientId === store.userData.id
})

/**
 * Флаг, управляющий видимостью диалога отмены заказа.
 */
const dialogCancelOrder = ref(false)

/**
 * Флаг, управляющий видимостью диалога принятия заказа.
 */
const dialogAcceptOrder = ref(false)

/**
 * Флаг, управляющий видимостью диалога отказа от заказа.
 */
const dialogRejectOrder = ref(false)

/**
 * Флаг, управляющий видимостью диалога отправки заказа.
 */
const dialogSendOrder = ref(false)

/**
 * Флаг, управляющий видимостью диалога взятия заказа в работу.
 */
const dialogTakeOrder = ref(false)

/**
 * Флаг, управляющий видимостью диалога отправки заказа клиенту.
 */
const dialogSendToClient = ref(false)

/**
 * Флаг, управляющий видимостью диалога подтверждения получения заказа.
 */
const dialogConfirmReceipt = ref(false)

/**
 * Открывает диалоговое окно подтверждения отмены заказа.
 * @param {number} orderId - ID заказа для отмены.
 */
const openCancelOrderDialog = (orderId: number | undefined) => {
  if (orderId === undefined) {
    showError('ID заказа не определен.')
    return
  }
  dialogCancelOrder.value = true
}

/**
 * Открывает диалоговое окно подтверждения принятия заказа.
 * @param {number} orderId - ID заказа для принятия.
 */
const openAcceptOrderDialog = (orderId: number | undefined) => {
  if (orderId === undefined) {
    showError('ID заказа не определен.')
    return
  }
  dialogAcceptOrder.value = true
}

/**
 * Открывает диалоговое окно подтверждения отказа от заказа.
 * @param {number} orderId - ID заказа.
 */
const openRejectOrderDialog = (orderId: number | undefined) => {
  if (orderId === undefined) {
    showError('ID заказа не определен.')
    return
  }
  dialogRejectOrder.value = true
}

/**
 * Открывает диалоговое окно подтверждения отправки заказа.
 * @param {number} orderId - ID заказа для отправки.
 */
const openSendOrderDialog = (orderId: number | undefined) => {
  if (orderId === undefined) {
    showError('ID заказа не определен.')
    return
  }
  dialogSendOrder.value = true
}

/**
 * Открывает диалоговое окно подтверждения взятия заказа в работу.
 * @param {number} orderId - ID заказа.
 */
const openTakeOrderDialog = (orderId: number | undefined) => {
  if (orderId === undefined) {
    showError('ID заказа не определен.')
    return
  }
  dialogTakeOrder.value = true
}

/**
 * Открывает диалоговое окно подтверждения отправки заказа клиенту.
 * @param {number} orderId - ID заказа.
 */
const openSendToClientDialog = (orderId: number | undefined) => {
  if (orderId === undefined) {
    showError('ID заказа не определен.')
    return
  }
  dialogSendToClient.value = true
}

/**
 * Открывает диалоговое окно подтверждения получения заказа.
 * @param {number} orderId - ID заказа.
 */
const openConfirmReceiptDialog = (orderId: number | undefined) => {
  if (orderId === undefined) {
    showError('ID заказа не определен.')
    return
  }
  dialogConfirmReceipt.value = true
}
/**
 * Отображает ошибку пользователю с помощью уведомления.
 * @param {string} message - Сообщение об ошибке.
 */
const showError = (message: string) => {
  notify({ type: 'error', text: message })
}

/**
 * Подтверждает отмену заказа после подтверждения пользователем.
 */
const confirmCancelOrder = async () => {
  if (!axios) {
    showError('Axios не внедрен.')
    return
  }
  const orderId = order.value?.id
  if (!orderId) {
    showError('ID заказа не определен.')
    return
  }
  try {
    await axios.put(`/api/orders/${orderId}/cancel`)
    notify({ type: 'success', text: 'Заказ успешно отменен!' })
    await fetchOrderDetails(props.orderNumber)
    await sender.sendSystemMessage(orderId, 'Заказ был отменен.')
  } catch (error) {
    showError('Ошибка при отмене заказа.')
    console.error('Ошибка отмены заказа:', error)
  } finally {
    dialogCancelOrder.value = false
  }
}

/**
 * Подтверждает принятие заказа после подтверждения пользователем.
 */
const confirmAcceptOrder = async () => {
  if (!axios) {
    showError('Axios не внедрен.')
    return
  }
  const orderId = order.value?.id
  if (!orderId) {
    showError('ID заказа не определен.')
    return
  }
  // Защита от принятия собственного заказа: швея не может принять заказ, если она же клиент
  if (order.value && store.userData?.role === 'SEAMSTRESS' && order.value.clientId === store.userData?.id) {
    showError('Вы не можете принять собственный заказ.')
    dialogAcceptOrder.value = false
    return
  }
  try {
    // Отправляем PUT запрос с пустым телом, но с правильными заголовками
    const response = await axios.put(`/api/orders/${orderId}/accept`, {}, {
      headers: {
        'Content-Type': 'application/json'
      }
    })
    notify({ type: 'success', text: 'Заказ успешно принят!' })
    await fetchOrderDetails(props.orderNumber)
    await sender.sendSystemMessage(orderId, 'Заказ был принят.')
  } catch (error: any) {
    console.error('Ошибка принятия заказа:', error)
    
    if (error.response?.status === 403) {
      showError('У вас нет прав для принятия этого заказа. Возможно, это ваш собственный заказ или заказ уже принят.')
    } else if (error.response?.status === 404) {
      showError('Заказ не найден.')
    } else if (error.response?.status === 401) {
      showError('Необходимо войти в систему.')
    } else {
      showError('Ошибка при принятии заказа: ' + (error.response?.data?.message || error.message))
    }
  } finally {
    dialogAcceptOrder.value = false
  }
}

/**
 * Подтверждает отмену от заказа после подтверждения пользователем.
 */
const confirmRejectOrder = async () => {
  if (!axios) {
    showError('Axios не внедрен.')
    return
  }
  const orderId = order.value?.id
  if (!orderId) {
    showError('ID заказа не определен.')
    return
  }
  if (isOwnOrder.value) {
    showError('Вы не можете отказаться от собственного заказа как швея.')
    dialogRejectOrder.value = false
    return
  }
  try {
    await axios.put(`/api/orders/${orderId}/reject`)
    notify({ type: 'success', text: 'Вы успешно отказались от заказа!' })
    await fetchOrderDetails(props.orderNumber)
    await sender.sendSystemMessage(orderId, 'От заказа отказались.')
  } catch (error) {
    showError('Ошибка при отказе от заказа.')
    console.error('Ошибка при отказе от заказа:', error)
  } finally {
    dialogRejectOrder.value = false
  }
}

/**
 * Отменяет операцию отмены заказа. Закрывает диалоговое окно.
 */
const cancelCancelOrder = () => {
  //  Отмена отмены :)
  dialogCancelOrder.value = false
}

/**
 * Отменяет операцию принятия заказа. Закрывает диалоговое окно.
 */
const cancelAcceptOrder = () => {
  dialogAcceptOrder.value = false
}

/**
 * Отменяет операцию отказа от заказа. Закрывает диалоговое окно.
 */
const cancelRejectOrder = () => {
  dialogRejectOrder.value = false
}

/**
 * Подтверждает отправку заказа после подтверждения пользователем.
 */
const confirmSendOrder = async () => {
  if (!axios) {
    showError('Axios не внедрен.')
    return
  }
  const orderId = order.value?.id
  if (!orderId) {
    showError('ID заказа не определен.')
    return
  }
  try {
    await axios.put(`/api/orders/${orderId}/send`)
    notify({ type: 'success', text: 'Заказ успешно отмечен как отправленный!' })
    await fetchOrderDetails(props.orderNumber)
    await sender.sendSystemMessage(orderId, 'Заказ был отправлен швее.')
  } catch (error) {
    showError('Ошибка при отправке заказа.')
    console.error('Ошибка отправки заказа:', error)
  } finally {
    dialogSendOrder.value = false
  }
}

/**
 * Отменяет операцию отправки заказа. Закрывает диалоговое окно.
 */
const cancelSendOrder = () => {
  dialogSendOrder.value = false
}

/**
 * Подтверждает взятие заказа в работу.
 */
const confirmTakeOrder = async () => {
  if (!axios) {
    showError('Axios не внедрен.')
    return
  }
  const orderId = order.value?.id
  if (!orderId) {
    showError('ID заказа не определен.')
    return
  }
  if (isOwnOrder.value) {
    showError('Вы не можете брать в работу собственный заказ.')
    dialogTakeOrder.value = false
    return
  }
  try {
    await axios.put(`/api/orders/${orderId}/take-in-work`)
    notify({ type: 'success', text: 'Заказ взят в работу!' })
    await fetchOrderDetails(props.orderNumber)
    await sender.sendSystemMessage(orderId, 'Заказ взят в работу.')
  } catch (error) {
    showError('Ошибка при взятии заказа в работу.')
    console.error('Ошибка при взятии заказа в работу:', error)
  } finally {
    dialogTakeOrder.value = false
  }
}

/**
 * Отменяет операцию взятия заказа в работу.
 */
const cancelTakeOrder = () => {
  dialogTakeOrder.value = false
}

/**
 * Подтверждает отправку заказа клиенту на проверку.
 */
const confirmSendToClient = async () => {
  if (!axios) {
    showError('Axios не внедрен.')
    return
  }
  const orderId = order.value?.id
  if (!orderId) {
    showError('ID заказа не определен.')
    return
  }
  if (isOwnOrder.value) {
    showError('Вы не можете отправлять собственный заказ клиенту.')
    dialogSendToClient.value = false
    return
  }
  try {
    await axios.put(`/api/orders/${orderId}/send-to-client`)
    notify({ type: 'success', text: 'Заказ отправлен клиенту на проверку!' })
    await fetchOrderDetails(props.orderNumber)
    await sender.sendSystemMessage(orderId, 'Заказ выполнен и отправлен клиенту на проверку.')
  } catch (error) {
    showError('Ошибка при отправке заказа клиенту.')
    console.error('Ошибка при отправке заказа клиенту:', error)
  } finally {
    dialogSendToClient.value = false
  }
}

/**
 * Отменяет операцию отправки заказа клиенту.
 */
const cancelSendToClient = () => {
  dialogSendToClient.value = false
}

/**
 * Подтверждает получение и завершение заказа.
 */
const confirmReceipt = async () => {
  if (!axios) {
    showError('Axios не внедрен.')
    return
  }
  const orderId = order.value?.id
  if (!orderId) {
    showError('ID заказа не определен.')
    return
  }
  try {
    await axios.put(`/api/orders/${orderId}/complete`)
    notify({ type: 'success', text: 'Заказ успешно завершен!' })
    await fetchOrderDetails(props.orderNumber)
    await sender.sendSystemMessage(orderId, 'Заказ завершен клиентом.')
  } catch (error) {
    showError('Ошибка при завершении заказа.')
    console.error('Ошибка при завершении заказа:', error)
  } finally {
    dialogConfirmReceipt.value = false
  }
}

/**
 * Отменяет операцию подтверждения получения заказа.
 */
const cancelConfirmReceipt = () => {
  dialogConfirmReceipt.value = false
}

const pollingInterval = 5000 // Интервал опроса в миллисекундах
let pollingTimer: NodeJS.Timeout | string | number | undefined = undefined

onMounted(async () => {
  if (props.orderNumber) {
    await fetchOrderDetails(props.orderNumber)
    startPolling()
    await loadMessages(Number(props.orderNumber))
    await scrollToBottom() // Прокрутите вниз при загрузке
  } else {
    error.value = 'Номер заказа не указан.'
  }
})

const startPolling = () => {
  pollingTimer = setInterval(async () => {
    if (props.orderNumber) {
      await fetchOrderDetails(props.orderNumber)
    }
  }, pollingInterval)
}

const stopPolling = () => {
  if (pollingTimer !== undefined) {
    clearInterval(pollingTimer)
    pollingTimer = undefined
  }
}

const statusColor = ref('brown')
const status = ref('Статус неизвестен')
const price = ref('')
const completionTime = ref('')
const address = ref('')
const note = ref('')
const remark = ref('')
const title = ref('')
const deliveryInfo = ref<any>(null)

const myServiceData = ref<Service>()

const orderStatusMap = (status: string) => {
  switch (status) {
    case 'NEW':
      return { text: 'Ожидает принятие швеёй', color: 'green' }
    case 'CANCELLED':
      return { text: 'Отменён', color: 'red' }
    case 'ACCEPTED':
      return { text: 'Ожидает оплаты', color: 'orange' }
    case 'PAID':
      return { text: 'Оплачен', color: 'cyan' }
    case 'COLLECTING':
      return { text: 'В сборке', color: 'light-blue' }
    case 'SENT':
      return { text: 'Отправлен', color: 'brown' }
    case 'IN_PROGRESS':
      return { text: 'В работе', color: 'blue' }
    case 'CHECKING':
      return { text: 'Проверка', color: 'purple' }
    case 'COMPLETED':
      return { text: 'Завершён', color: 'primary' }
    default:
      return { text: 'Статус неизвестен', color: 'brown' }
  }
}

const fetchOrderDetails = async (orderNumber: string) => {
  if (!axios) {
    console.error('Axios не внедрен')
    return
  }
  loading.value = true
  try {
    const response = await axios?.get<Order>(`/api/orders/${orderNumber}`)
    const newOrderData = response.data

    // Сравнение и обновление данных
    // if (order.value) {
    //   console.log('Сравнение и обновление данных ', order.value)
    //   // Сравнение и обновление других полей, например, сообщений
    //   if (order.value.messages !== newOrderData.messages) {
    //     messages.value = newOrderData.messages
    //   }
    // }
    order.value = newOrderData
    // Обновление status.value и statusColor.value в зависимости от статуса
    const statusInfo = orderStatusMap(order.value.status)
    status.value = statusInfo.text
    statusColor.value = statusInfo.color
    // console.log('order:', order.value)

    interface AdditionalInfo {
      deliveryTime: string
      price: string
      deliveryMethod: string
      paymentMethod: string
      defectDescription?: string
      dimensions?: string
      deliveryInfo?: {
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
      // ... other properties ...
    }

    // ... in fetchOrderDetails ...
    const additionalInfo: AdditionalInfo = JSON.parse(order.value.additionalInfo)

    // console.log('additionalInfo:', additionalInfo)
    completionTime.value = additionalInfo.deliveryTime
    price.value = additionalInfo.price
    note.value = additionalInfo.deliveryMethod + ', ' + additionalInfo.paymentMethod
    
    // Извлекаем информацию о доставке
    deliveryInfo.value = additionalInfo.deliveryInfo || null
    remark.value = ''
    if (additionalInfo.defectDescription) {
      remark.value = additionalInfo.defectDescription
    }
    if (additionalInfo.dimensions) {
      if (remark.value) {
        remark.value = remark.value + ', ' + additionalInfo.dimensions
      } else {
        remark.value = additionalInfo.dimensions
      }
    }
    address.value = store.userData?.address || ''
    if (!order.value.service && order.value.service !== null && order.value.service !== '') {
      title.value = order.value.service || ''
      console.log('title: ', title.value)
      console.log('order.value.service: ', order.value.service)
    }
    await loadServiceData(order.value.serviceId)
    await loadMessages(order.value.id)
  } catch (error) {
    console.error('Ошибка при загрузке заказов:', error)
  } finally {
    loading.value = false
  }
}

const loadServiceData = async (serviceId: number) => {
  if (!serviceId) {
    loading.value = false
    return
  }
  if (myServiceData.value?.id === serviceId) {
    return
  }
  try {
    console.log('serviceId: ', serviceId)
    const response = await axios?.get<Service>('/api/services/' + serviceId)
    if (!response) {
      throw new Error('Ошибка получения данных')
    }
    myServiceData.value = response.data
    console.log('myServiceData: ', myServiceData.value)
    title.value = myServiceData.value.title
  } catch (err) {
    if (axios && err instanceof AxiosError && err.response) {
      error.value = err.response.data || 'Ошибка при загрузке данных.'
      console.error(error.value)
    } else {
      error.value = 'Ошибка сети или приложения.'
      console.error(error.value)
    }
  }
}

const seamstress = reactive({
  name: getFio(),
  avatar: '/avatar01.svg',
  rating: 4,
})

watch(
  () => userData.value,
  (newUserData) => {
    console.log('User changed:', newUserData)
    seamstress.name = getFio()
  },
)

export interface Message {
  id: number
  messageDate: string // Or Date, if you parse it
  userId: number | null
  userName: string
  orderId: number
  text: string
}

const messages = ref<Message[]>([])

const newMessage = ref('')

const goBack = () => {
  router.back()
}

const viewPhotos = () => {
  // Implement photo viewing logic (e.g., open a dialog)
  console.log('Viewing photos...')
}

const sendMessage = async () => {
  if (newMessage.value.trim() !== '') {
    if (!axios) {
      console.error('Axios не внедрен')
      return
    }
    try {
      const orderId = order.value?.id
      if (!orderId) {
        console.error('ID заказа не определен')
        return
      }
      await axios.post(`/api/messages`, {
        orderId: orderId, //  Убедитесь, что orderId отправляется
        text: newMessage.value,
        userName: store.userData?.username,
      })
      newMessage.value = ''
      await loadMessages(orderId)
      await scrollToBottom() // Вызов функции прокрутки
    } catch (error) {
      console.error('Ошибка при отправке сообщения:', error)
    }
  }
}

const loadMessages = async (orderId: number) => {
  if (!axios) {
    console.error('Axios не внедрен')
    return
  }
  // messagesLoading.value = true
  try {
    const response = await axios.get(`/api/messages/order/${orderId}`)
    if (response.data) {
      if (messages.value.length != response.data.length) {
        messages.value = response.data
        await scrollToBottom() // Вызов функции прокрутки
      }
    } else {
      messages.value = []
    }
  } catch (error) {
    console.error('Ошибка при загрузке сообщений:', error)
  } finally {
    messagesLoading.value = false
  }
}

onUnmounted(() => {
  stopPolling()
})

function getFio(): string {
  const { lastName = '', firstName = '', middleName = '' } = userData.value || {}
  return `${lastName}${firstName ? ` ${firstName.charAt(0)}.` : ''}${middleName ? ` ${middleName.charAt(0)}.` : ''}`
}
</script>

<style scoped>
/* Add your custom styles here */
.order-detail-card {
  display: flex;
  flex-direction: column;
  background-color: #fef7ff;
}

.seamstress-card {
  border-radius: 32px;
  background: #fff;
}

.chat-messages {
  max-height: 300px;
  overflow-y: auto;
}

.order-list-title {
  color: var(--Secondary, rgba(0, 49, 45, 0.5));
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.21px;
}

.order-list-subtitle {
  color: #181b11;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}

.order-detail-header {
  color: var(--Text_Color, #00312d);
  font-size: 28px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.42px;
}

.order-detail-subheader {
  color: #181b11;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.36px;
}

.alert-status {
  display: flex;
  padding: 16px;
  align-items: center;
  gap: 16px;
  border-radius: 4px;
  display: inline-block;
}

.alert-text {
  color: var(--Tetriary, #eafde7);
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}

.cancel-btn-text {
  overflow-wrap: break-word; /* разрешает перенос слов */
  word-wrap: break-word;
  white-space: normal;
}

.message-date {
  font-size: 12px;
  color: gray;
}

.message-text {
  overflow-wrap: break-word; /* разрешает перенос слов */
  word-wrap: break-word;
  white-space: normal;
}
</style>
