import MaterialsContent from '@/components/cabinet/MaterialsContent.vue'
import ServicesContent from '@/components/cabinet/ServicesContent.vue'
import ServicesContentForPay from '@/components/cabinet/ServicesContentForPay.vue'
import ServicesContentSeamstress from '@/components/cabinet/ServicesContentSeamstress.vue'
import OrderHistoryContent from '@/components/cabinet/OrderHistoryContent.vue'
import ServiceOrderHistory from '@/components/cabinet/ServiceOrderHistory.vue'
import IncomeContent from '@/components/cabinet/IncomeContent.vue'
import GoodsContent from '@/components/cabinet/GoodsContent.vue'
import ProfileContent from '@/components/cabinet/ProfileContent.vue'
import ProfileContentSeamstress from '@/components/cabinet/ProfileContentSeamstress.vue'
import AccountContent from '@/components/cabinet/AccountContent.vue'
import OrderDetail from '@/components/cabinet/OrderDetail.vue'
import { OrderStatus } from '@/components/cabinet/types'
import type { ValidRoute, ChipOption, MenuItem } from '@/components/cabinet/types'

// Map of valid routes to their corresponding components
export const componentMap: Record<ValidRoute, unknown> = {
  materials: MaterialsContent,
  services: ServicesContent,
  'services-seamstress': ServicesContentSeamstress,
  'order-history': OrderHistoryContent,
  'materials-submenu': OrderHistoryContent,
  'services-submenu': ServiceOrderHistory,
  income: IncomeContent,
  profile: ProfileContent,
  'profile-seamstresses': ProfileContentSeamstress,
  account: AccountContent,
  'order-detail': OrderDetail,
  goods: GoodsContent,
  'services-pay': ServicesContentForPay,
}

// Map of valid routes to their corresponding titles
export const componentTitleMap: Record<ValidRoute, string> = {
  materials: 'Материалы',
  services: 'Услуги',
  'services-seamstress': 'Заказы',
  'order-history': 'История заказов',
  'materials-submenu': 'Заказы материалов',
  'services-submenu': 'Заказы услуг',
  income: 'Доход',
  profile: 'Профиль',
  'profile-seamstresses': 'Профиль швеи',
  account: 'Аккаунт',
  'order-detail': 'Заказ',
  goods: 'Товары',
  'services-pay': 'Оплата',
}

// Chip options for filtering orders
export const chipOptions: ChipOption[] = [
  {
    value: OrderStatus.All,
    label: 'Все заказы',
    color: 'primary',
    textColor: 'white',
    variant: 'tonal',
  },
  { value: OrderStatus.Received, label: 'Получен', variant: 'outlined' },
  { value: OrderStatus.Return, label: 'Возврат', variant: 'outlined' },
  { value: OrderStatus.Cancel, label: 'Отмена', variant: 'outlined' },
]

// Menu items data
export const menuItemsClient: MenuItem[] = [
  { id: 1, title: 'Материалы', icon: 'mdi:mdi-store', active: false, route: 'materials' },
  { id: 2, title: 'Услуги', icon: 'mdi:mdi-shopping-outline', active: false, route: 'services' },
  {
    id: 3,
    title: 'История заказов',
    icon: 'mdi:mdi-history',
    active: false,
    dropdown: true,
    route: 'order-history',
    isOpen: false,
    submenu: [
      { id: 4, title: 'Заказы материалов', active: false, route: 'materials-submenu' },
      { id: 5, title: 'Заказы услуг', active: false, route: 'services-submenu' },
    ],
  },
  {
    id: 6,
    title: 'Профиль',
    icon: 'mdi:mdi-account-circle',
    active: false,
    route: 'profile',
  },
  { id: 7, title: 'Аккаунт', icon: 'mdi:mdi-cog', active: false, route: 'account' },
]

export const menuItemsSeamstress: MenuItem[] = [
  { id: 2, title: 'Заказы', icon: 'mdi:mdi-shopping-outline', active: false, route: 'services-seamstress' },
  {
    id: 3,
    title: 'История заказов',
    icon: 'mdi:mdi-history',
    active: false,
    route: 'services-submenu',
  },
  { id: 8, title: 'Доходы', icon: 'mdi:mdi-poll', active: false, route: 'income' },
  {
    id: 6,
    title: 'Профиль',
    icon: 'mdi:mdi-account-circle',
    active: false,
    route: 'profile',
  },
  { id: 7, title: 'Аккаунт', icon: 'mdi:mdi-cog', active: false, route: 'account' },
]

export const menuItemsSeller: MenuItem[] = [
  { id: 2, title: 'Заказы', icon: 'mdi:mdi-shopping-outline', active: false, route: 'services' },
  {
    id: 3,
    title: 'История заказов',
    icon: 'mdi:mdi-history',
    active: false,
    route: 'services-submenu',
  },
  { id: 8, title: 'Доходы', icon: 'mdi:mdi-poll', active: false, route: 'income' },
  { id: 9, title: 'Товары', icon: 'mdi:mdi-package-variant-closed', active: false, route: 'goods' },
  {
    id: 6,
    title: 'Профиль',
    icon: 'mdi:mdi-account-circle',
    active: false,
    route: 'profile',
  },
  { id: 7, title: 'Аккаунт', icon: 'mdi:mdi-cog', active: false, route: 'account' },
]

export const menuItemsAdmin: MenuItem[] = [
  { id: 2, title: 'Заказы', icon: 'mdi:mdi-shopping-outline', active: false, route: 'services' },
  {
    id: 6,
    title: 'Профиль',
    icon: 'mdi:mdi-account-circle',
    active: false,
    route: 'profile',
  },
  { id: 7, title: 'Аккаунт', icon: 'mdi:mdi-cog', active: false, route: 'account' },
]
