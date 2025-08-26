<script setup lang="ts">
import { ref, onMounted, inject } from 'vue'
import type { AxiosInstance } from 'axios'
import { AxiosError } from 'axios'
import { type Category } from '@/types/services'

const axios = inject<AxiosInstance>('axios')

const services = ref<Category[]>([])

onMounted(async () => {
  try {
    console.log('Fetching categories...')
    const response = await axios?.get('/api/categories')
    if (!response) {
      throw new Error('Ошибка получения данных')
    }
    console.log('response: ', response)
    services.value = response.data
  } catch (err) {
    if (axios && err instanceof AxiosError && err.response) {
      const errorMessage = err.response.data || 'Ошибка при загрузке данных.'
      console.error(errorMessage)
    } else {
      console.error('Ошибка сети или приложения.')
    }
  }
})
</script>

<template>
  <v-container class="all-services-section">
    <v-row>
      <v-col cols="12" md="6">
        <div>
          <h2 class="all-services-title mb-4">Все услуги</h2>
          <p class="all-services-text">
            Находите проверенных швей рядом с вами! Быстрый и удобный онлайн-сервис для заказа услуг
            по подшиву и ремонту одежды. С нами вы экономите время и деньги, получая качественный
            результат
          </p>
        </div>
      </v-col>
    </v-row>

    <v-row class="mt-8" justify="start">
      <v-col v-for="service in services" :key="service.id" cols="12" sm="6" md="4" lg="3">
        <v-tooltip location="top" open-on-hover class="service-tooltip">
          <template v-slot:activator="{ props }">
            <v-card class="service-card" :to="'/services/categoryid/' + service.id" v-bind="props">
              <v-img :src="service.image" cover height="310" class="service-image">
                <v-card-text class="pa-0">
                  <div class="card-text-container">
                    <span class="card-text">{{ service.name }}</span>
                  </div>
                </v-card-text>
              </v-img>
            </v-card>
          </template>
          <span>{{ service.description }}</span>
        </v-tooltip>
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>
.all-services-section {
  padding: 2rem;
}

.service-card {
  border-radius: 16px;
  overflow: hidden;
  transition: transform 0.3s ease;
  cursor: pointer;
}

.service-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.service-image {
  position: relative;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.35) 0%, rgba(0, 0, 0, 0.35) 78%);
}

.card-text-container {
  position: absolute;
  bottom: 0;
  left: 0;
  padding: 16px;
  width: 100%;
  z-index: 1;
}

.all-services-title {
  color: var(--Text_Color, #00312d);
  font-family: Poppins;
  font-size: 32px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}
.all-services-text {
  color: var(--Text_Color, #00312d);
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}

.card-text {
  color: var(--Tetriary, #eafde7);
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 0.24px;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8);
}

.service-tooltip .v-overlay-content {
  background-color: #00312d;
  color: #eafde7;
  padding: 10px;
  border-radius: 4px;
  font-family: Poppins;
  font-size: 14px;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}
</style>
