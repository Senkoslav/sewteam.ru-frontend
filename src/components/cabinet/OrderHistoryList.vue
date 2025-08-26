<template>
  <v-container fluid class="cabinet-container pa-0">
    <v-card class="main-content" elevation="0">
      <v-card-title class="cabinet-title pa-0 ma-0 mb-3">
        <slot name="title"></slot>
      </v-card-title>
      <v-card-text class="px-0 mx-0">
        <v-chip-group
          v-model="selectedChip"
          column
          selected-class="chip-selected"
          class="chip-group"
        >
          <v-chip
            v-for="option in chipOptions"
            :key="option.value"
            :value="option.value"
            class="chip"
            :color="option.color"
            :variant="option.variant"
            :text-color="option.textColor"
            @click="handleChipClick(option.value)"
            :aria-label="`Фильтр по статусу: ${option.label}`"
          >
            {{ option.label }}
          </v-chip>
        </v-chip-group>
        <v-row>
          <v-col cols="12">
            <div v-if="filteredOrders.length > 0">
              <OrderHistoryItem
                v-for="order in paginatedOrders"
                :key="order.number"
                :order="order"
              />
            </div>
            <div v-else>
              <p>Нет заказов для отображения.</p>
            </div>
          </v-col>
        </v-row>
      </v-card-text>
      <v-card-actions>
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
import OrderHistoryItem from './OrderHistoryItem.vue'
import VPagination from './VPagination.vue'
import { ref, computed, type PropType } from 'vue'
import type { Order, ChipOption } from './types'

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

const handleChipClick = (chipValue: string) => {
  selectedChip.value = chipValue
  currentPage.value = 1
}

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
</script>

<style scoped>
@import './common.css';
</style>
