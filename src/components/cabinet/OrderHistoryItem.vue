<template>
  <v-card
    class="order-item mb-3 me-2"
    elevation="0"
    :class="{ 'order-item-to-pay': order.status === 'К оплате' }"
    @click="goToOrderDetail(order.number)"
  >
    <v-card-text>
      <v-row align="center" justify="space-between">
        <v-col cols="auto" v-if="showCheckBox">
          <v-checkbox-btn
            v-model="orderPay"
            color="primary"
            @click.stop
          ></v-checkbox-btn>
        </v-col>
        <v-col cols="auto">
          <p class="order-info-text">
            {{ order.date }}
          </p>
        </v-col>
        <v-col cols="auto">
          <p class="order-info-text">№ {{ order.number }}</p>
        </v-col>
        <v-col cols="auto">
          <slot name="product">
            <p class="order-info-text">
              <u>{{ order.product }}</u>
            </p>
          </slot>
        </v-col>
        <v-col cols="auto">
          <slot name="company">
            <p class="order-info-text">
              <u>{{ order.company }}</u>
            </p>
          </slot>
        </v-col>
        <v-col cols="auto">
          <div class="d-flex flex-column align-center">
            <v-chip :color="getChipColor(order)" label>{{ order.status }}</v-chip>
            <DeliveryStatus 
              v-if="order.additionalInfo"
              :additional-info="order.additionalInfo"
              :order-status="order.status"
            />
          </div>
        </v-col>
        <v-col cols="auto">
          <p class="order-info-text">{{ order.price }}</p>
        </v-col>
      </v-row>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import type { Order, OrderPay } from './types';
import { useRouter } from 'vue-router';
import { ref } from 'vue'
import DeliveryStatus from '@/components/delivery/DeliveryStatus.vue'

const props = defineProps<{
  order: Order;
  showCheckBox?: boolean;
}>();

const router = useRouter();

const orderPay = ref<OrderPay>({});

const goToOrderDetail = (orderNumber: string) => {
  router.push(`/cabinet/order-detail/${orderNumber}`);
};

const getChipColor = (order: Order) => {
  return order.statusColor;
};
</script>

<style scoped>
.order-item {
  border-radius: 16px;
}

.order-item-to-pay {
  background-color: #eafde7;
}

.order-info-text {
  color: #181b11;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}
</style>
