<template>
  <div v-if="hasDelivery" class="delivery-status">
    <v-chip
      :color="deliveryStatusColor"
      size="small"
      variant="tonal"
      prepend-icon="mdi:mdi-truck-delivery"
    >
      {{ deliveryStatusText }}
    </v-chip>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  additionalInfo: string
  orderStatus: string
}

const props = defineProps<Props>()

const deliveryInfo = computed(() => {
  try {
    const info = JSON.parse(props.additionalInfo)
    return info.deliveryInfo || null
  } catch {
    return null
  }
})

const hasDelivery = computed(() => {
  return deliveryInfo.value && deliveryInfo.value.offer
})

const deliveryStatusText = computed(() => {
  if (!hasDelivery.value) return ''
  
  const method = getDeliveryMethod()
  if (method === 'yandex') {
    return 'Яндекс.Доставка'
  }
  return method
})

const deliveryStatusColor = computed(() => {
  if (!hasDelivery.value) return 'grey'
  
  const method = getDeliveryMethod()
  switch (method) {
    case 'yandex':
      return 'yellow-darken-2'
    case 'pickup':
      return 'green'
    case 'post':
      return 'blue'
    case 'courier':
      return 'purple'
    default:
      return 'grey'
  }
})

const getDeliveryMethod = (): string => {
  try {
    const info = JSON.parse(props.additionalInfo)
    return info.deliveryMethod || ''
  } catch {
    return ''
  }
}
</script>

<style scoped>
.delivery-status {
  margin-top: 0.25rem;
}
</style>