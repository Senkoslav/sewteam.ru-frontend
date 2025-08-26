<template>
  <v-container fluid class="service-details-container">
    <v-row>
      <v-col cols="12" md="6">
        <v-card class="service-info-card" elevation="0">
          <v-card-text>
            <h1 class="service-title">{{ service.title }}</h1>
            <p class="service-description" v-html="service.requirements"></p>
            <v-list lines="one" class="characteristics-list pt-8">
              <template v-for="(characteristic, index) in service.fields" :key="index">
                <v-list-item class="characteristic-item">
                  <v-list-item-title class="characteristic-title-container">
                    <span class="characteristic-title pe-2">{{ characteristic.name }}</span>
                    <span class="characteristic-value">{{ characteristic.label }}</span>
                  </v-list-item-title>
                </v-list-item>
                <v-divider thickness="1" color="rgba(152, 227, 110, 1)" class="border-opacity-100"></v-divider>
              </template>
            </v-list>
            <div class="price-and-term pt-4">
              <div class="price pe-16">
                <span class="price-label pb-2">Цена</span>
                <span class="price-value">{{ service.priceRange }}</span>
              </div>
              <div class="term">
                <span class="term-label pb-2">Срок (дней)</span>
                <span class="term-value">{{ service.leadTime }}</span>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="12" md="6">
        <v-img :src="service.imageUrl" cover class="service-image"></v-img>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { type Service } from '@/types/services'

const props = defineProps<{
  service: Service
}>()
console.log('ServiceIdDetails started with props: ', props)
</script>

<style scoped>
.service-details-container {
  padding: 1rem;
}

.service-info-card {
  border-radius: 16px;
}

.service-title {
  color: var(--Text_Color, #00312d);
  font-family: Poppins;
  font-size: 32px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.service-description {
  color: var(--Text_Color, #00312d);
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}

.characteristics-list {
  border: 0px solid rgba(152, 227, 110, 1);
  border-radius: 0px;
  padding: 0px;
  padding-inline: 0px;
}

/* Remove padding-inline from v-list-item */
.characteristics-list .v-list-item--density-default:not(.v-list-item--nav).v-list-item--one-line {
  padding-inline: 0px;
}

.characteristic-item {
  padding: 0px;
  padding-inline: 0px;
}

.characteristic-title-container {
  display: flex;
  justify-content: space-between;
  width: 100%;
  padding-inline: 0px;
}

.characteristic-title {
  color: var(--Text_Color, #00312d);
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 0.24px;
}

.characteristic-value {
  color: var(--Text_Color, #00312d);
  text-align: right;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
  overflow-wrap: break-word; /* разрешает перенос слов */
  word-wrap: break-word;
  white-space: normal;
}

.price-and-term {
  display: flex;
  gap: 2rem;
}

.price,
.term {
  display: flex;
  flex-direction: column;
}

.price-label,
.term-label {
  font-weight: bold;
}

.service-image {
  border-radius: 16px;
  max-height: 450px;
}

/* Стили для списков внутри service-description */
.service-description :deep(ul),
.service-description :deep(ol) {
  margin-left: 30px;
  padding-left: 0; /* Опционально, для сброса стандартного padding браузера, если margin-left уже его учитывает */
}
</style>
