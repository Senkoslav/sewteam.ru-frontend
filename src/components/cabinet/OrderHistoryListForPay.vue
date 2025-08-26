<template>
  <v-container fluid class="cabinet-container pa-0">
    <v-card class="main-content" elevation="0">
      <v-card-title class="cabinet-title pa-0 ma-0 mb-3">
        <slot name="title"></slot>
      </v-card-title>
      <v-card-text class="px-0 mx-0">
        <v-row>
          <v-col cols="12">
            <div v-if="filteredOrders.length > 0">
              <v-data-table
                :headers="headers"
                :items="paginatedOrders"
                :items-per-page="ordersPerPage"
                v-model:page="currentPage"
                hide-default-footer
                class="order-table"
                density="compact"
                hover
              >
                <template #item="{ item }">
                  <tr class="text-no-wrap" @click="goToOrderDetail(item.number)">
                    <td>
                      <v-checkbox-btn
                        v-model="item.selected"
                        color="primary"
                        @click.stop
                      ></v-checkbox-btn>
                    </td>
                    <td>
                      <span class="order-info-text">{{ item.date }}</span>
                    </td>
                    <td>
                      <span class="order-info-text">№ {{ item.number }}</span>
                    </td>
                    <td>
                      <span class="order-info-text text-decoration-underline">{{
                        item.product
                      }}</span>
                    </td>
                    <td>
                      <span class="order-info-text text-decoration-underline">{{
                        item.company
                      }}</span>
                    </td>
                    <td>
                      <v-chip :color="getChipColor(item)" label>{{ item.status }}</v-chip>
                    </td>
                    <td>
                      <span class="order-info-text">{{ item.price }}</span>
                    </td>
                  </tr>
                </template>
              </v-data-table>
            </div>
            <div v-else class="text-center py-4">
              <p class="text-h6 text-grey-darken-1">Нет заказов для отображения.</p>
            </div>
          </v-col>
        </v-row>
      </v-card-text>
      <v-card-actions class="justify-center">
        <VPagination
          v-model="currentPage"
          :length="totalPages"
          @update:modelValue="handlePageChange"
        />
      </v-card-actions>
    </v-card>
  </v-container>
</template>

<script setup lang="ts">
import VPagination from './VPagination.vue'
import { ref, computed, watchEffect, type PropType } from 'vue'
import type { Order, ChipOption } from './types'
import { useRouter } from 'vue-router'

const router = useRouter()

const props = defineProps({
  orders: {
    type: Array as PropType<Order[]>,
    required: true,
  },
  chipOptions: {
    type: Array as PropType<ChipOption[]>,
    required: true,
  },
})

const selectedChip = ref('all')
const currentPage = ref(1)
const ordersPerPage = ref(7)

const headers = ref([
  { title: '', key: 'select', width: '5%', sortable: false },
  { title: 'Дата', key: 'date', width: '15%' },
  { title: 'Номер', key: 'number', width: '10%' },
  { title: 'Услуга', key: 'product', width: '25%' },
  { title: 'Компания', key: 'company', width: '20%' },
  { title: 'Статус', key: 'status', width: '15%' },
  { title: 'Цена', key: 'price', width: '10%' },
])

const goToOrderDetail = (orderNumber: string) => {
  console.log('goToOrderDetail', orderNumber)
  router.push(`/cabinet/order-detail/${orderNumber}`)
}

const getChipColor = (order: Order) => {
  switch (order.status) {
    case 'Ожидает':
      return 'green'
    case 'К оплате':
      return 'purple'
    case 'В работе':
      return 'blue'
    case 'Проверка':
      return 'orange'
    default:
      return 'gray'
  }
}

const emit = defineEmits<{
  (e: 'selection-changed', selected: Order[]): void
}>()

const handlePageChange = (page: number) => {
  currentPage.value = page
}

const filteredOrders = computed(() => {
  if (selectedChip.value === 'all') {
    return props.orders
  }
  return props.orders.filter((order) => order.status === selectedChip.value)
})

const totalPages = computed(() => {
  return Math.max(1, Math.ceil(filteredOrders.value.length / ordersPerPage.value))
})

const paginatedOrders = computed(() => {
  const start = (currentPage.value - 1) * ordersPerPage.value
  const end = start + ordersPerPage.value
  return filteredOrders.value.slice(start, end)
})

watchEffect(() => {
  if (!paginatedOrders.value) {
    emit('selection-changed', [])
  }
  const selected = paginatedOrders.value.filter((order) => order.selected)
  emit('selection-changed', selected)
})
</script>

<style scoped>
@import './common.css';

.order-table {
  border-radius: 16px;
  overflow: hidden; /* Ensure rounded corners apply to the content */
}

.order-info-text {
  font-size: 16px;
}

.text-decoration-underline {
  text-decoration: underline;
}
</style>
