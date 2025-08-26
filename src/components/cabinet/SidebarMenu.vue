<template>
  <v-card class="sidebar-menu" elevation="0">
    <v-list class="ma-0 pa-0 ps-4">
      <div v-if="menuItems.length > 0">
        <template v-for="item in menuItems" :key="item.id">
          <!-- Submenu items -->
          <template v-if="item.dropdown">
            <v-list-item
              v-if="item.title"
              class="menu-item"
              :prepend-icon="item.icon"
              :active="item.active"
              active-class="menu-item-active"
              @click="toggleSubmenu(item)"
            >
              <v-list-item-title class="menu-title">
                {{ item.title }}
                <v-icon
                  class="ms-2"
                  :icon="isOpen ? 'mdi:mdi-chevron-up' : 'mdi:mdi-chevron-down'"
                ></v-icon>
              </v-list-item-title>
            </v-list-item>
            <div v-if="isOpen">
              <v-list-item
                v-for="subItem in item.submenu"
                :key="subItem.id"
                class="menu-item submenu-item ps-8 ms-10"
                active-class="menu-item-active"
                @click.stop="setActiveItem(subItem, item)"
                :active="subItem.id === activeItemId"
                :aria-current="subItem.id === activeItemId ? 'page' : undefined"
              >
                <div v-if="subItem.title">
                  <v-list-item-title class="menu-title">
                    {{ subItem.title }}
                  </v-list-item-title>
                </div>
              </v-list-item>
            </div>
          </template>
          <!-- Regular menu item -->
          <v-list-item
            v-else
            :prepend-icon="item.icon"
            class="menu-item"
            active-class="menu-item-active"
            @click="setActiveItem(item)"
            :active="item.id === activeItemId"
            :aria-current="item.id === activeItemId ? 'page' : undefined"
          >
            <v-list-item-title class="menu-title">
              {{ item.title }}
            </v-list-item-title>
          </v-list-item>
        </template>
      </div>
    </v-list>
    <v-card-text>
      <div class="ps-4">
        <p class="balance-text">Баланс:</p>
        <p v-if="balanceLoading" class="balance-sum pb-3">Загрузка...</p>
        <p v-else class="balance-sum pb-3">{{ formatCurrency(userBalance) }}</p>

        <p class="balance-text">К оплате (все заказы):</p>
        <p v-if="amountDueLoading" class="balance-sum pb-3">Загрузка...</p>
        <p v-else class="balance-sum pb-3">{{ formatCurrency(amountDue) }}</p>

        <v-btn color="primary" class="btn-payment mb-3" @click="handlePaymentClick">Оплатить</v-btn>
        <v-btn color="secondary" class="btn-deposit mb-2" @click="handleDepositClick">
          Пополнить баланс
        </v-btn>
        <v-btn class="btn-withdraw mb-2" @click="handleWithdrawClick">
          <span class="btn-withdraw-text">Запросить вывод</span>
        </v-btn>
      </div>
      <v-btn variant="text" class="support-link" @click="handleSupportClick"
        >Написать в тех. поддержку</v-btn
      >
    </v-card-text>

    <!-- Диалоговое окно для сообщений -->
    <v-dialog v-model="dialogVisible" max-width="500">
      <v-card>
        <v-card-title class="text-h5">Уведомление</v-card-title>
        <v-card-text>{{ dialogMessage }}</v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="primary" text @click="dialogVisible = false"> OK </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Диалоговое окно для ввода суммы пополнения -->
    <v-dialog v-model="depositDialogVisible" max-width="500" persistent>
      <v-card>
        <v-card-title class="text-h5">Пополнить баланс</v-card-title>
        <v-card-text>
          <v-text-field
            v-model="depositAmount"
            label="Сумма пополнения"
            type="number"
            prefix="₽"
            autofocus
            @keyup.enter="confirmDeposit"
          ></v-text-field>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="grey darken-1" text @click="depositDialogVisible = false">Отмена</v-btn>
          <v-btn color="primary" text @click="confirmDeposit">Пополнить</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Диалоговое окно для ввода суммы вывода -->
    <v-dialog v-model="withdrawDialogVisible" max-width="500" persistent>
      <v-card>
        <v-card-title class="text-h5">Запросить вывод средств</v-card-title>
        <v-card-text>
          <v-text-field
            v-model="withdrawAmount"
            label="Сумма для вывода"
            type="number"
            prefix="₽"
            autofocus
            @keyup.enter="confirmWithdraw"
          ></v-text-field>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="grey darken-1" text @click="withdrawDialogVisible = false">Отмена</v-btn>
          <v-btn color="primary" text @click="confirmWithdraw">Запросить</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Диалоговое окно для пополнения баланса через Тинькофф -->
    <v-dialog v-model="tinkoffDepositDialogVisible" width="auto">
      <v-card>
        <v-card-title>
          <v-row align="center">
            <v-col class="ps-5">
              <span>Пополнение баланса</span>
            </v-col>
            <v-col cols="auto" class="pe-0">
              <v-btn
                icon="mdi:mdi-close"
                @click="tinkoffDepositDialogVisible = false"
                variant="text"
              ></v-btn>
            </v-col>
          </v-row>
        </v-card-title>
        <v-card-text class="pt-0">
          <form
            class="payform-tbank"
            name="payform-tbank-deposit"
            onsubmit="pay(this); return false;"
          >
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
              placeholder="Сумма пополнения"
              name="amount"
              required
              :value="depositAmount"
            />
            <input
              class="payform-tbank-row"
              type="hidden"
              placeholder="Номер операции"
              name="order"
              :value="`DEPOSIT-${userId}`"
            />
            <input
              class="payform-tbank-row"
              type="text"
              placeholder="Описание"
              name="description"
              value="Пополнение баланса"
            />
            <input
              class="payform-tbank-row"
              type="text"
              placeholder="ФИО плательщика"
              name="name"
              :value="userData?.username || ''"
            />
            <input
              class="payform-tbank-row"
              type="email"
              placeholder="E-mail"
              name="email"
              :value="userData?.email || ''"
            />
            <input
              class="payform-tbank-row"
              type="tel"
              placeholder="Контактный телефон"
              name="phone"
              :value="userData?.phone || ''"
            />
            <input class="payform-tbank-row payform-tbank-btn" type="submit" value="Оплатить" />
          </form>
        </v-card-text>
      </v-card>
    </v-dialog>
  </v-card>
</template>

<script setup lang="ts">
import { ref, onMounted, watch, inject } from 'vue'
import { menuItemsClient, menuItemsSeamstress, menuItemsSeller, menuItemsAdmin } from './constants'
import type { ValidRoute, MenuItem } from './types'
import { useRouter, useRoute } from 'vue-router'
import { useStore } from '@/stores/store'
import { storeToRefs } from 'pinia'
import type { AxiosInstance } from 'axios'
import { type Order as OrderBack } from '@/types/order'
import { notify } from '@kyvg/vue3-notification'

const emit = defineEmits<{
  (e: 'menu-item-selected', route: ValidRoute): void
}>()

const store = useStore()
const router = useRouter()
const route = useRoute()
const axios = inject<AxiosInstance>('axios')

const { lastBalanceUpdateTime } = storeToRefs(store) // Получаем реактивную ссылку на состояние

watch(lastBalanceUpdateTime, () => {
  fetchUserBalance()
  fetchAmountDue() // Также обновим сумму к оплате, если нужно
})

const menuItems = ref<MenuItem[]>([])

// Currently active menu item ID
const activeItemId = ref<number | null>(null)

// User balance
const userBalance = ref<number>(0)
const balanceLoading = ref<boolean>(false)

const amountDue = ref<number>(0)
const amountDueLoading = ref<boolean>(false)

// Submenu open state
const isOpen = ref<boolean>(true)

// Dialog state
const dialogVisible = ref(false)
const dialogMessage = ref('')
const userId = ref<number>(0)

// Deposit dialog state
const depositDialogVisible = ref(false)
const depositAmount = ref<string>('1000')
const tinkoffDepositDialogVisible = ref(false)

// Withdraw dialog state
const withdrawDialogVisible = ref(false)
const withdrawAmount = ref<string>('1000')

const toggleSubmenu = (item: MenuItem) => {
  if (item && item.dropdown) {
    isOpen.value = !isOpen.value
  }
  console.log('isOpen', isOpen.value)
}

// Helper functions
const emitMenuItemSelected = (route: ValidRoute | undefined) => {
  if (route) {
    emit('menu-item-selected', route)
  }
}

const updateActiveItemId = (id: number) => {
  activeItemId.value = id
}

const resetParentActiveState = () => {
  menuItems.value.forEach((item) => {
    item.active = false
  })
}

const updateParentActiveState = (parentId: number | null) => {
  if (parentId === null) return
  const parentItem = menuItems.value.find((item) => item.id === parentId)
  if (!parentItem || parentItem.active) return
  parentItem.active = true
}

const findMenuItem = (item: MenuItem, parentItem?: MenuItem): MenuItem | undefined => {
  return (
    parentItem?.submenu?.find((subItem) => subItem.id === item.id) ||
    menuItems.value.find((menuItem) => menuItem.id === item.id)
  )
}

const setActiveItem = (item: MenuItem, parentItem?: MenuItem) => {
  const selectedItem = findMenuItem(item, parentItem)
  if (!selectedItem || selectedItem.id === activeItemId.value) return
  emitMenuItemSelected(selectedItem.route)
  router.push(`/cabinet/${selectedItem.route}`)
  resetParentActiveState()
  updateActiveItemId(selectedItem.id)
  updateParentActiveState(parentItem?.id || null)
}

const { userData } = storeToRefs(store)

const formatCurrency = (value: number | null | undefined): string => {
  if (value === null || value === undefined) {
    return '0,00 ₽'
  }
  return `${value.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ₽`
}

const fetchUserBalance = async () => {
  if (!axios) {
    console.error('Axios не внедрен для получения баланса')
    return
  }
  balanceLoading.value = true
  try {
    const response = await axios.get('/api/balances/') // Эндпоинт для получения баланса текущего пользователя
    if (response.status === 200 && response.data) {
      userBalance.value = parseFloat(response.data.balance)
    } else {
      console.error('Ошибка при загрузке баланса:', response.status, response.data)
      userBalance.value = 0
    }
  } catch (error) {
    console.error('Исключение при загрузке баланса:', error)
    userBalance.value = 0
  } finally {
    balanceLoading.value = false
  }
}

const fetchAmountDue = async () => {
  if (!axios) {
    console.error('Axios не внедрен для получения суммы к оплате')
    return
  }
  amountDueLoading.value = true
  try {
    const response = await axios.get('/api/orders/my')
    if (response.status === 200 && Array.isArray(response.data)) {
      const sum = response.data
        .filter((order: OrderBack) => order.status === 'ACCEPTED')
        .reduce((total: number, order: OrderBack) => {
          try {
            const additionalInfo = order.additionalInfo ? JSON.parse(order.additionalInfo) : {}
            return total + (parseFloat(additionalInfo.price) || 0)
          } catch {
            return total
          }
        }, 0)
      amountDue.value = sum
    } else {
      console.error(
        'Ошибка при загрузке заказов для суммы к оплате:',
        response.status,
        response.data,
      )
      amountDue.value = 0
    }
  } catch (error) {
    console.error('Исключение при загрузке заказов для суммы к оплате:', error)
    amountDue.value = 0
  } finally {
    amountDueLoading.value = false
  }
}

watch(
  () => userData.value?.role,
  (newRole) => {
    onRoleChanged(newRole)
    if (newRole === 'CLIENT') {
      // Загружаем баланс и сумму к оплате только для клиента
      fetchUserBalance()
      fetchAmountDue()
    } else {
      userBalance.value = 0 // Сбрасываем для других ролей, если это необходимо
      amountDue.value = 0
    }
  },
)

// Set initial active state
const onRoleChanged = (newRole: string | undefined) => {
  if (newRole === 'CLIENT') {
    menuItems.value = menuItemsClient
  } else if (newRole === 'SEAMSTRESS') {
    menuItems.value = menuItemsSeamstress
  } else if (newRole === 'SELLER') {
    menuItems.value = menuItemsSeller
  } else if (newRole === 'ADMIN') {
    menuItems.value = menuItemsAdmin
  } else {
    menuItems.value = []
  }
  const currentRoutePath = route.path.replace('/cabinet/', '')
  const initialItem =
    menuItems.value.find((item) => item.route === currentRoutePath) ||
    menuItems.value
      .flatMap((item) => item.submenu || [])
      .find((subItem) => subItem.route === currentRoutePath)
  if (initialItem) {
    const parentItem = menuItems.value.find((item) => item.submenu?.includes(initialItem))
    setActiveItem(initialItem, parentItem)
  }
}

onMounted(() => {
  onRoleChanged(userData.value?.role)
  // Первичная загрузка данных, если роль уже установлена (например, при перезагрузке страницы)
  if (userData.value?.role === 'CLIENT') {
    fetchUserBalance()
    fetchAmountDue()
  }
})

const handleDepositClick = () => {
  depositAmount.value = '1000'
  depositDialogVisible.value = true
}

const confirmDeposit = async () => {
  const amountNumber = parseFloat(depositAmount.value)

  if (isNaN(amountNumber) || amountNumber <= 0) {
    dialogMessage.value = 'Пожалуйста, введите корректную положительную сумму для пополнения.'
    dialogVisible.value = true
    return
  }

  if (!axios) {
    console.error('Axios не внедрен для выполнения пополнения')
    dialogMessage.value = 'Ошибка: Не удалось выполнить операцию. Попробуйте позже.'
    dialogVisible.value = true
    return
  }

  depositDialogVisible.value = false // Close the input dialog

  try {
    const response = await axios.post('/api/balances/deposit', { amount: amountNumber })
    if (response.status === 200 && response.data && response.data.userId) {
      userId.value = response.data.userId
    } else {
      const message = `Ошибка при пополнении баланса: ${response.data?.message || response.status}`
      notify({
        text: message,
        type: 'error',
      })
    }
  } catch (error) {
    console.error('Исключение при пополнении баланса:', error)
    const message = `Ошибка при пополнении баланса`
    notify({
      text: message,
      type: 'error',
    })
  }

  tinkoffDepositDialogVisible.value = true // Закрыть диалог ввода суммы и открыть диалог оплаты Тинькофф

  /*
  try {
    balanceLoading.value = true // Можно использовать существующий индикатор или добавить новый
    const response = await axios.post('/api/balances/deposit', { amount: amountNumber })
    if (response.status === 200 && response.data) {
      const message = `Баланс успешно пополнен на ${formatCurrency(amountNumber)}.`
      notify({
        text: message,
        type: 'success',
      })
      await fetchUserBalance() // Обновляем баланс на странице
    } else {
      const message = `Ошибка при пополнении баланса: ${response.data?.message || response.status}`
      notify({
        text: message,
        type: 'error',
      })
    }
  } catch (error) {
    console.error('Исключение при пополнении баланса:', error)
    const message = `Ошибка при пополнении баланса`
    notify({
      text: message,
      type: 'error',
    })
  } finally {
    balanceLoading.value = false
  }
  */
}

const handlePaymentClick = () => {
  console.log('Payment Click')
  router.push(`/cabinet/services-pay`)
}

const handleWithdrawClick = () => {
  // Проверим текущий баланс перед открытием диалога вывода
  if (userBalance.value <= 0) {
    dialogMessage.value = 'На вашем балансе нет средств для вывода.'
    dialogVisible.value = true
    return
  }
  withdrawAmount.value = Math.min(userBalance.value, 50).toFixed(2) // Предложим вывести 50 или остаток, если он меньше
  withdrawDialogVisible.value = true
}

const confirmWithdraw = async () => {
  const amountNumber = parseFloat(withdrawAmount.value)

  if (isNaN(amountNumber) || amountNumber <= 0) {
    dialogMessage.value = 'Пожалуйста, введите корректную положительную сумму для вывода.'
    dialogVisible.value = true
    return
  }

  if (amountNumber > userBalance.value) {
    dialogMessage.value = `Сумма вывода (${formatCurrency(amountNumber)}) не может превышать текущий баланс (${formatCurrency(userBalance.value)}).`
    dialogVisible.value = true
    return
  }

  if (!axios) {
    console.error('Axios не внедрен для выполнения вывода')
    dialogMessage.value = 'Ошибка: Не удалось выполнить операцию. Попробуйте позже.'
    dialogVisible.value = true
    return
  }

  withdrawDialogVisible.value = false // Close the input dialog

  try {
    balanceLoading.value = true
    const response = await axios.post('/api/balances/withdraw', { amount: amountNumber })
    if (response.status === 200 && response.data) {
      notify({
        text: `Запрос на вывод ${formatCurrency(amountNumber)} успешно отправлен. Баланс обновлен.`,
        type: 'success',
      })
      await fetchUserBalance() // Обновляем баланс на странице
    } else {
      notify({
        text: `Ошибка при выводе средств: ${response.data?.message || response.status}`,
        type: 'error',
      })
    }
  } catch (error) {
    console.error('Исключение при выводе средств:', error)
    notify({ text: `Ошибка при выводе средств: ${error}`, type: 'error' })
  } finally {
    balanceLoading.value = false
  }
}

const handleSupportClick = () => {
  console.log('Support Click')
  router.push('/under-construction')
}
</script>

<style scoped>
.sidebar-menu {
  width: 300px;
  display: flex;
  flex-direction: column;
}

.menu-item {
  border-radius: 8px;
}

.submenu-item {
  padding-left: 48px;
}

.support-link {
  color: #000;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.21px;
  text-decoration: underline;
}

.card-text {
  flex: 0;
}

.menu-title {
  color: var(--Text_Color, #00312d);
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}

.balance-text,
.balance-sum {
  color: #000;
  font-style: normal;
  line-height: normal;
  letter-spacing: 0.24px;
}

.balance-text {
  font-size: 16px;
  font-weight: 700;
}

.balance-sum {
  font-size: 24px;
  font-weight: 500;
  letter-spacing: 0.36px;
}

.btn-payment {
  border-radius: 16px;
}

.btn-deposit {
  border-radius: 16px;
  background: #e4e4e4;
}

.btn-withdraw {
  border-radius: 16px;
  background: #e4e4e4;
}

.btn-withdraw-text {
  color: var(--Secondary, rgba(0, 49, 45, 0.5));
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 0.24px;
}

.menu-item-active {
  background: var(--Tetriary, #eafde7);
  border-radius: 8px;
  height: 42px;
  align-items: center;
  align-self: stretch;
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
