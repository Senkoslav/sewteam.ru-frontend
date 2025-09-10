export type ValidRoute =
  | 'materials'
  | 'services'
  | 'order-history'
  | 'materials-submenu'
  | 'services-submenu'
  | 'income'
  | 'profile'
  | 'profile-seamstresses'
  | 'account'
  | 'order-detail'
  | 'goods'
  | 'services-seamstress'
  | 'services-pay'

export interface MenuItem {
  id: number
  title: string
  icon?: string
  active: boolean
  dropdown?: boolean
  submenu?: MenuItem[]
  route?: ValidRoute
  isOpen?: boolean
}

export interface ChipOption {
  value: string
  label: string
  color?: string
  variant: 'outlined' | 'flat' | 'text' | 'elevated' | 'tonal' | 'plain' | undefined
  textColor?: string
}

export const enum OrderStatus {
  All = 'all',
  Received = 'Получен',
  Return = 'Возврат',
  Cancel = 'Отмена',
}

export interface Order {
  date: string;
  number: string;
  product: string;
  company: string;
  status: string;
  statusColor: string;
  price: string;
  selected?: boolean;
  additionalInfo?: string;
}

export interface OrderPay {
  number?: string;
  price?: string;
  selected?: boolean;
}
