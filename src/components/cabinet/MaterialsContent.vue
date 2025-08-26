<template>
  <OrderHistoryList :orders="orders" :chipOptions="chipOptions">
    <template #title>Заказы материалов</template>
  </OrderHistoryList>
</template>

<script setup lang="ts">
import OrderHistoryList from './OrderHistoryList.vue'
import { ref } from 'vue'
import type { Order, ChipOption } from './types'

const chipOptions = ref<ChipOption[]>([
  { value: 'all', label: 'Все заказы', color: 'primary', textColor: 'white', variant: 'tonal' },
  { value: 'К оплате', label: 'К оплате', color: 'green', variant: 'outlined' },
  { value: 'В доставке', label: 'В доставке', color: 'green', variant: 'outlined' },
])

const orders = ref<Order[]>([
  {
    date: '23 января 2025, 14:38',
    number: '1103',
    product: 'Белые нитки',
    company: 'ООО “Нитки”',
    status: 'К оплате',
    statusColor: 'green',
    price: '3 300,55 ₽',
  },
  {
    date: '22 января 2025, 14:38',
    number: '1102',
    product: 'Белые нитки',
    company: 'ООО “Нитки”',
    status: 'В доставке',
    statusColor: 'green',
    price: '3 300,55 ₽',
  },
  {
    date: '21 января 2025, 14:38',
    number: '1101',
    product: 'Белые нитки',
    company: 'ООО “Нитки”',
    status: 'К оплате',
    statusColor: 'green',
    price: '3 300,55 ₽',
  },
  {
    date: '20 января 2025, 14:38',
    number: '1100',
    product: 'Черные нитки',
    company: 'ООО “Нитки”',
    status: 'К оплате',
    statusColor: 'green',
    price: '3 300,55 ₽',
  },
  {
    date: '19 января 2025, 14:38',
    number: '1099',
    product: 'Красные нитки',
    company: 'ООО “Нитки”',
    status: 'В доставке',
    statusColor: 'green',
    price: '3 300,55 ₽',
  },
  {
    date: '18 января 2025, 14:38',
    number: '1098',
    product: 'Синие нитки',
    company: 'ООО “Нитки”',
    status: 'К оплате',
    statusColor: 'green',
    price: '3 300,55 ₽',
  },
])
</script>
