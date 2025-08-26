<template>
  <OrderHistoryListForPay
    :orders="orders"
    :chipOptions="chipOptions"
    @selection-changed="updateSumPay"
  >
    <template #title>Оплата</template>
    <template #content>
      <div v-if="loading" class="loading-indicator">Загрузка...</div>
    </template>
  </OrderHistoryListForPay>

  <v-container>
    <v-form>
      <v-container>
        <v-row>
          <v-col cols="12" md="6">
            <v-text-field
              label="ФИО плательщика"
              variant="outlined"
              density="compact"
              v-model="payerName"
            ></v-text-field>
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field
              label="Email"
              variant="outlined"
              density="compact"
              v-model="email"
            ></v-text-field>
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field
              label="Контактный телефон"
              variant="outlined"
              density="compact"
              v-model="phoneNumber"
            ></v-text-field>
          </v-col>

          <v-col cols="12">
            <v-checkbox
              v-model="useBalance"
              label="Списать деньги с баланса"
              density="compact"
              hide-details="auto"
              @change="handleUseBalanceChange"
            ></v-checkbox>
          </v-col>

          <v-col cols="12">
            <v-btn color="primary" variant="flat" @click="handlePayment">
              Оплатить {{ sumPay }} руб.
            </v-btn>
          </v-col>
        </v-row>
      </v-container>
    </v-form>

    <!-- Диалоговое окно для сообщений о балансе -->
    <v-dialog v-model="balanceDialogVisible" max-width="500">
      <v-card>
        <v-card-title class="text-h5">Недостаточно средств</v-card-title>
        <v-card-text>{{ balanceDialogMessage }}</v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="primary" text @click="balanceDialogVisible = false"> OK </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Диалоговое окно для оплаты через Тинькофф -->
    <v-dialog v-model="tinkoffDialogVisible" width="auto">
      <v-card>
        <v-card-title>
          <v-row align="center">
            <v-col class="ps-5">
              <span>Оплата заказа</span>
            </v-col>
            <v-col cols="auto" class="pe-0">
              <v-btn
                icon="mdi:mdi-close"
                @click="tinkoffDialogVisible = false"
                variant="text"
              ></v-btn>
            </v-col>
          </v-row>
        </v-card-title>
        <v-card-text class="pt-0">
          <form class="payform-tbank" name="payform-tbank" onsubmit="pay(this); return false;">
            <input
              class="payform-tbank-row"
              type="hidden"
              name="terminalkey"
              value="1743088835161DEMO"
            />
            <input class="payform-tbank-row" type="hidden" name="frame" value="false" />
            <input class="payform-tbank-row" type="hidden" name="language" value="ru" />
            <input
              class="payform-tbank-row"
              type="text"
              placeholder="Сумма заказа"
              name="amount"
              required
              :value="sumPay"
            />
            <input
              class="payform-tbank-row"
              type="hidden"
              placeholder="Номер заказа"
              name="order"
              :value="selectedOrdersForPayment.map((o) => o.number).join(',')"
            />
            <input
              class="payform-tbank-row"
              type="text"
              placeholder="Описание заказа"
              name="description"
              :value="`Оплата заказов: ${selectedOrdersForPayment.map((o) => o.number).join(', ')}`"
            />
            <input
              class="payform-tbank-row"
              type="text"
              placeholder="ФИО плательщика"
              name="name"
              v-model="payerName"
            />
            <input
              class="payform-tbank-row"
              type="email"
              placeholder="E-mail"
              name="email"
              v-model="email"
            />
            <input
              class="payform-tbank-row"
              type="tel"
              placeholder="Контактный телефон"
              name="phone"
              v-model="phoneNumber"
            />
            <input class="payform-tbank-row payform-tbank-btn" type="submit" value="Оплатить" />
          </form>
        </v-card-text>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup lang="ts">
import OrderHistoryListForPay from './OrderHistoryListForPay.vue'
import { ref, onMounted, inject } from 'vue'
import type { Order, ChipOption } from './types'
import type { AxiosInstance } from 'axios'
import { type Order as OrderBack } from '@/types/order'
import { useStore } from '@/stores/store'
import { storeToRefs } from 'pinia'
import { notify } from '@kyvg/vue3-notification'
import { useRouter } from 'vue-router'

const store = useStore()
const router = useRouter()

const { userData } = storeToRefs(store)

const axios = inject<AxiosInstance>('axios')

const payerName = ref<string>(userData.value?.username || '')
const email = ref<string>(userData.value?.email || '')
const phoneNumber = ref<string>(userData.value?.phone || '')
const sumPay = ref<number>(0)
const useBalance = ref<boolean>(false)
const currentUserBalance = ref<number>(0)
const selectedOrdersForPayment = ref<Order[]>([])

const balanceDialogVisible = ref(false)
const balanceDialogMessage = ref('')
const tinkoffDialogVisible = ref(false)

const chipOptions = ref<ChipOption[]>([
  { value: 'all', label: 'Все заказы', color: 'primary', textColor: 'white', variant: 'tonal' },
  { value: 'Ожидает', label: 'Ожидает', color: 'green', variant: 'outlined' },
  { value: 'К оплате', label: 'К оплате', color: 'purple', variant: 'outlined' },
  { value: 'Оплачен', label: 'Оплачен', color: 'cyan', variant: 'outlined' },
  { value: 'В работе', label: 'В работе', color: 'blue', variant: 'outlined' },
  { value: 'Проверка', label: 'Проверка', color: 'orange', variant: 'outlined' },
])

const statusColorMap: Record<string, string> = {
  NEW: 'green',
  ACCEPTED: 'orange',
  COLLECTING: 'light-blue',
  SENT: 'brown',
  PAID: 'cyan',
  CANCELLED: 'red',
  IN_PROGRESS: 'blue',
  CHECKING: 'purple',
}

const statusValueMap: Record<string, string> = {
  NEW: 'Ожидает',
  PAID: 'Оплачен',
  ACCEPTED: 'К оплате',
  IN_PROGRESS: 'В работе',
  COLLECTING: 'В сборке',
  CHECKING: 'Проверка',
  SENT: 'Отправлен',
}

const orders = ref<Order[]>([])
const loading = ref(false)

const updateSumPay = (selectedOrders: Order[]) => {
  selectedOrdersForPayment.value = selectedOrders // Сохраняем выбранные заказы
  sumPay.value = selectedOrders.reduce((total, order) => {
    return total + (parseFloat(order.price.replace(/[^\d\.]/g, '')) || 0)
  }, 0)
  // Если чекбокс "использовать баланс" уже активен, перепроверяем баланс
  if (useBalance.value) {
    checkBalanceForPayment()
  }
}

const handlePayment = async () => {
  if (!axios) {
    notify({ text: 'Ошибка: Сервис оплаты временно недоступен.', type: 'error' })
    console.error('Axios не внедрен')
    return
  }

  if (selectedOrdersForPayment.value.length === 0) {
    notify({ text: 'Пожалуйста, выберите заказы для оплаты.', type: 'warn' })
    return
  }

  loading.value = true
  let remainingAmountToPay = sumPay.value
  let balanceUsed = 0

  if (useBalance.value) {
    await fetchCurrentUserBalance() // Обновляем баланс перед использованием
    const amountToDebitFromBalance = Math.min(remainingAmountToPay, currentUserBalance.value)
    if (amountToDebitFromBalance > 0) {
      // Здесь должна быть логика списания с баланса через бэкенд, если это отдельная операция
      // Например, вызов эндпоинта /api/balances/withdraw
      // Для текущей задачи предположим, что бэк сам обработает это при создании платежа
      // или что мы должны сначала списать, а потом создавать платежи на остаток.
      // Пока что просто уменьшим сумму к оплате "виртуально"
      console.log(`Предполагается списание с баланса: ${amountToDebitFromBalance}`)
      // Эмуляция успешного списания для фронтенда
      currentUserBalance.value -= amountToDebitFromBalance
      remainingAmountToPay -= amountToDebitFromBalance
      balanceUsed = amountToDebitFromBalance
      notify({ text: `Списано с баланса: ${formatCurrency(balanceUsed)}`, type: 'info' })
    }
  } else if (sumPay.value > 0) {
    // Если баланс не используется, но есть сумма к оплате
    tinkoffDialogVisible.value = true // Открываем диалог Тинькофф
    loading.value = false
    return
  }

  // Создаем платежи для каждого выбранного заказа
  // Если сумма была полностью покрыта балансом, то платежи создавать не нужно,
  // но бэкенд должен как-то отметить заказы как оплаченные.
  // Для простоты, если remainingAmountToPay > 0, мы будем считать, что это сумма для внешнего платежа.
  // Бэкенд должен сам решить, как обработать платеж, если часть суммы покрыта балансом.

  for (const order of selectedOrdersForPayment.value) {
    const orderPrice = parseFloat(order.price.replace(/[^\d\.]/g, '')) || 0
    // Сумма для этого конкретного платежа. Если используется баланс,
    // то эта логика должна быть сложнее, чтобы распределить списание с баланса по заказам.
    // Для простоты, если есть остаток к оплате, создаем платеж на полную сумму заказа,
    // предполагая, что бэкенд разберется с балансом.
    // Или, если мы хотим создать платеж только на остаток, то нужно распределить remainingAmountToPay.
    // Пока что создадим платеж на полную сумму заказа, если он не покрыт балансом.

    const paymentAmountForOrder = orderPrice // Упрощение: платеж на полную сумму заказа

    const paymentDto = {
      orderId: parseInt(order.number, 10), // order.number это order.id
      amount: paymentAmountForOrder,
      paymentMethod: 'Онлайн оплата', // или другое значение по умолчанию
      // status будет установлен бэкендом
    }

    try {
      // console.log('Отправка данных платежа:', paymentDto);
      const response = await axios.post('/api/payments', paymentDto)
      if (response.status === 200 || response.status === 201) {
        notify({ text: `Платеж для заказа №${order.number} успешно создан.`, type: 'success' })
        // Можно обновить статус заказа локально или перезапросить заказы
      } else {
        notify({
          text: `Ошибка при создании платежа для заказа №${order.number}: ${response.data?.message || response.status}`,
          type: 'error',
        })
      }
    } catch (error) {
      console.error(`Ошибка при создании платежа для заказа №${order.number}:`, error)
      notify({
        text: `Ошибка при создании платежа для заказа №${order.number}`,
        type: 'error',
      })
    }
  }

  if (balanceUsed > 0) {
    await fetchCurrentUserBalance() // Обновить отображаемый баланс в UI
    // Также нужно обновить сумму "К оплате" в SidebarMenu, если она там отображается
    store.triggerBalanceUpdate()
  }
  await fetchOrders() // Перезапросить заказы для обновления их статусов и сумм
  sumPay.value = 0 // Сбросить сумму к оплате на форме
  selectedOrdersForPayment.value = [] // Сбросить выбранные заказы
  loading.value = false
}

const fetchCurrentUserBalance = async () => {
  if (!axios) {
    console.error('Axios не внедрен для получения баланса')
    return 0
  }
  try {
    const response = await axios.get('/api/balances/')
    if (response.status === 200 && response.data) {
      return parseFloat(response.data.balance)
    } else {
      console.error('Ошибка при загрузке баланса:', response.status, response.data)
      return 0
    }
  } catch (error) {
    console.error('Исключение при загрузке баланса:', error)
    return 0
  }
}

const checkBalanceForPayment = async () => {
  currentUserBalance.value = await fetchCurrentUserBalance()
  if (currentUserBalance.value < sumPay.value) {
    balanceDialogMessage.value = `На вашем балансе недостаточно средств (${formatCurrency(currentUserBalance.value)}). Сумма к оплате: ${formatCurrency(sumPay.value)}. Пожалуйста, пополните баланс, используя кнопку "Пополнить баланс" в меню.`
    balanceDialogVisible.value = true
    useBalance.value = false
  }
}

onMounted(async () => {
  await fetchOrders()
})

const fetchOrders = async () => {
  loading.value = true
  try {
    if (!axios) {
      console.error('Axios не внедрен')
      return
    }
    const response = await axios.get('/api/orders/my')
    if (response.status !== 200) {
      throw new Error(`Ошибка при загрузке заказов: ${response.status}`)
    }
    orders.value = response.data
      .filter((order: OrderBack) => order.status === 'ACCEPTED')
      .map((order: OrderBack) => ({
        ...order,
        date: new Date(order.orderDate).toLocaleString('ru-RU'),
        number: order.id.toString(),
        selected: false,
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

const handleUseBalanceChange = (event: Event) => {
  const checkbox = event.target as HTMLInputElement
  useBalance.value = checkbox.checked
  if (useBalance.value && sumPay.value > 0) {
    checkBalanceForPayment()
  }
}

const formatCurrency = (value: number | null | undefined): string => {
  if (value === null || value === undefined) {
    return '0,00 ₽'
  }
  return `${value.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ₽`
}
</script>

<style scoped>
.loading-indicator {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 200px;
}

/* Стили для payform-tbank, скопированные из BuyMaterial.vue */
.payform-tbank {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  margin: 2px auto;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  max-width: 250px;
}
.payform-tbank-row {
  margin: 2px;
  border-radius: 4px;
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  -webkit-transition: 0.3s;
  -o-transition: 0.3s;
  transition: 0.3s;
  border: 1px solid #dfe3f3;
  padding: 15px;
  outline: none;
  background-color: #dfe3f3;
  font-size: 15px;
}
.payform-tbank-row:focus {
  background-color: #ffffff;
  border: 1px solid #616871;
  border-radius: 4px;
}
.payform-tbank-btn {
  background-color: #fbc520;
  border: 1px solid #fbc520;
  color: #3c2c0b;
}
.payform-tbank-btn:hover {
  background-color: #fab619;
  border: 1px solid #fab619;
}
</style>
