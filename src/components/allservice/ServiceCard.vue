<template>
  <v-card class="service-card" :to="'/services/serviceid/' + service.id">
    <v-img
      :src="service.imageUrl"
      cover
      height="302"
      class="service-image"
      :alt="service.title || 'Изображение услуги'"
    >
      <template v-slot:error>
        <!-- Обработка ошибки загрузки изображения -->
        <v-icon size="x-large">mdi:mdi-image-broken</v-icon>
      </template>
    </v-img>
    <v-card-text class="service-text">
      <div class="text-container">
        <span class="service-title">{{ service.title }}</span>
        <span class="service-description">{{ service.description }}</span>
      </div>
      <span class="service-price">{{ service.priceRange }}</span>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import { type Service } from '@/types/services'

defineProps<{
  service: Service
}>()
</script>

<style scoped>
.service-card {
  border-radius: 16px;
  overflow: hidden;
  transition: transform 0.3s ease;
  cursor: pointer;
  min-height: 400px; /* Изменено на min-height для адаптивности */
}

.service-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.service-image {
  position: relative; /* Добавлено для корректного отображения placeholder */
  background-color: rgba(174, 133, 133, 1);
}

.service-text {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 10px;
}

.text-container {
  display: flex;
  flex-direction: column;
  gap: 3px;
  margin-bottom: 10px;
}

.service-title {
  color: var(--dl-color-default-textcolor);
  font-family: Manrope;
  font-size: 16px;
  font-weight: 700;
  line-height: normal;
}

.service-description {
  color: rgba(0, 49, 45, 0.5);
  font-family: Manrope;
  font-size: 14px;
  font-weight: 400;
  line-height: normal;
}

.service-price {
  color: var(--dl-color-default-textcolor);
  font-family: Manrope;
  font-size: 16px;
  font-weight: 700;
  line-height: normal;
}
</style>
