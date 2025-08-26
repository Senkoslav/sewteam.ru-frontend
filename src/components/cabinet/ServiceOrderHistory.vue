<template>
  <OrderHistoryList :orders="orders" :chipOptions="chipOptions">
    <template #title>История заказов услуг</template>
    <template #content>
      <div v-if="loading" class="loading-indicator">Загрузка...</div>
    </template>
  </OrderHistoryList>
</template>

<script setup lang="ts">
import OrderHistoryList from './OrderHistoryList.vue';
import { ref, onMounted, inject } from 'vue';
import type { Order, ChipOption } from './types';
import type { AxiosInstance } from 'axios';
import { type Order as OrderBack } from '@/types/order';

const axios = inject<AxiosInstance>('axios');

const chipOptions = ref<ChipOption[]>([
  { value: 'all', label: 'Все заказы', color: 'primary', textColor: 'white', variant: 'tonal' },
  { value: 'Выполнен', label: 'Выполнен', color: 'green', variant: 'outlined' },
  { value: 'Возврат', label: 'Возврат', color: 'orange', variant: 'outlined' },
  { value: 'Отмена', label: 'Отмена', color: 'red', variant: 'outlined' },
]);

const statusColorMap: Record<string, string> = {
  COMPLETED: 'green',
  REFUND: 'orange',
  CANCELLED: 'red',
};

const statusValueMap: Record<string, string> = {
  COMPLETED: 'Выполнен',
  REFUND: 'Возврат',
  CANCELLED: 'Отмена',
}

const orders = ref<Order[]>([]);
const loading = ref(false);

onMounted(async () => {
  loading.value = true;
  try {
    if (!axios) {
      console.error('Axios не внедрен');
      return;
    }
    const response = await axios.get('/api/orders/my/history');
    if (response.status !== 200) {
      throw new Error(`Ошибка при загрузке истории заказов: ${response.status}`);
    }
    orders.value = response.data
      .map((order: OrderBack) => ({
        ...order,
        date: new Date(order.orderDate).toLocaleString('ru-RU'),
        number: order.id.toString(),
        product: order.service || 'Услуга не указана',
        company: order.company || 'Не назначено',
        statusColor: statusColorMap[order.status] || 'gray',
        price: (() => {
          try {
            if (!order.additionalInfo) return 'Цена не указана';
            const additionalInfo = JSON.parse(order.additionalInfo);
            return additionalInfo.price ? `${additionalInfo.price} ₽` : 'Цена не указана';
          } catch {
            return 'Цена не указана';
          }
        })(),
      }))
      .map((order: Order) => ({
        ...order,
        status: statusValueMap[order.status] || order.status,
      }))
      .sort((a: Order, b: Order) => new Date(b.date).getTime() - new Date(a.date).getTime());
  } catch (error) {
    console.error('Ошибка при загрузке истории заказов:', error);
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.loading-indicator {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 200px;
}
</style>
