export interface Order {
  date: string
  number: string
  product: string
  company: string
  status: string
  price: string
}

export const orders: Order[] = [
  {
    date: '23 января 2025, 14:38',
    number: '1103',
    product: 'Белые нитки',
    company: 'ООО “Нитки”',
    status: 'Получен',
    price: '3 300,55 ₽',
  },
  {
    date: '22 января 2025, 14:38',
    number: '1102',
    product: 'Белые нитки',
    company: 'ООО “Нитки”',
    status: 'Возврат',
    price: '3 300,55 ₽',
  },
  {
    date: '21 января 2025, 14:38',
    number: '1101',
    product: 'Белые нитки',
    company: 'ООО “Нитки”',
    status: 'Отмена',
    price: '3 300,55 ₽',
  },
  {
    date: '20 января 2025, 14:38',
    number: '1100',
    product: 'Черные нитки',
    company: 'ООО “Нитки”',
    status: 'Получен',
    price: '3 300,55 ₽',
  },
  {
    date: '19 января 2025, 14:38',
    number: '1099',
    product: 'Красные нитки',
    company: 'ООО “Нитки”',
    status: 'Возврат',
    price: '3 300,55 ₽',
  },
  {
    date: '18 января 2025, 14:38',
    number: '1098',
    product: 'Синие нитки',
    company: 'ООО “Нитки”',
    status: 'Отмена',
    price: '3 300,55 ₽',
  },
]
