<template>
  <v-container class="remont-view">
    <v-row>
      <v-col cols="12">
        <div class="header-section">
          <h2 class="header-title">{{ headerTitle }}</h2>
        </div>
      </v-col>
    </v-row>

    <v-row class="search-section">
      <v-col cols="12" md="6">
        <h3 class="search-title">Поиск по названию услуги</h3>
        <v-text-field
          v-model="searchQuery"
          variant="outlined"
          label="Введите название услуги"
          density="compact"
          class="search-input"
          prepend-inner-icon="mdi:mdi-magnify"
        ></v-text-field>
      </v-col>
    </v-row>

    <v-row class="services-section mt-8">
      <v-col cols="12">
        <h3 class="services-title">Все услуги</h3>
      </v-col>
    </v-row>

    <v-row class="services-cards" justify="start">
      <v-col
        v-for="service in filteredServices"
        :key="service.title"
        cols="12"
        sm="6"
        md="4"
        lg="3"
      >
        <ServiceCard :service="service" />
      </v-col>
    </v-row>
    <v-row v-if="filteredServices.length === 0" class="mt-4">
      <v-col cols="12">
        <p class="no-results">По вашему запросу ничего не найдено.</p>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, inject } from 'vue'
import { notify } from '@kyvg/vue3-notification'
import ServiceCard from './ServiceCard.vue'
import { type Service } from '@/types/services'
import type { AxiosInstance } from 'axios'
import { AxiosError } from 'axios'

const axios = inject<AxiosInstance>('axios')

const emit = defineEmits<{
  (e: 'showError', value: string): void
}>()

const props = defineProps({
  serviceName: {
    type: String,
    required: true,
  },
})

const error = ref('')
const searchQuery = ref('')

const services = ref<Service[]>([])

const headerTitle = computed(() => {
  if (props.serviceName === 'remont') {
    return 'Ремонт'
  } else if (props.serviceName === 'podshiv') {
    return 'Подшив'
  } else if (props.serviceName === 'vishivka') {
    return 'Вышивка и брендирование'
  } else if (props.serviceName === 'vyazanie') {
    return 'Вязание'
  } else if (props.serviceName === 'krupnye-partii') {
    return 'Заказы крупных партий'
  } else {
    return 'Услуги'
  }
})

const filteredServices = computed(() => {
  return services.value.filter((service) =>
    service.title.toLowerCase().includes(searchQuery.value.toLowerCase()),
  )
})

onMounted(async () => {
  try {
    const response = await axios?.get('/api/services/all-enabled')
    if (!response) {
      throw new Error('Ошибка получения данных')
    }
    services.value = response.data
  } catch (err) {
    if (axios && err instanceof AxiosError && err.response) {
      const errorMessage = err.response.data || 'Ошибка при загрузке данных.'
      console.error(errorMessage)
    } else {
      console.error('Ошибка сети или приложения.')
    }
  }

  if (!props.serviceName) {
    error.value = 'Неверное или отсутствующее название услуги.'
    notify({ text: error.value, type: 'error' })
    emit('showError', 'Неверное или отсутствующее название услуги.')
  }
  searchQuery.value = props.serviceName
  if (filteredServices.value.length === 0) {
    searchQuery.value = ''
  }
  console.log('serviceName: ', props.serviceName)
  console.log('filteredServices: ', filteredServices.value)
})
</script>

<style scoped>
.remont-view {
  padding: 2rem;
}

.header-section {
  margin-bottom: 2rem;
}

.header-title {
  color: var(--Text_Color, #00312d);
  font-family: Poppins;
  font-size: 32px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.search-section {
  margin-bottom: 2rem;
}

.search-title {
  color: #000;
  font-family: Manrope;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  margin-bottom: 1rem;
}

.search-input {
  max-width: 500px;
}

.services-title {
  color: var(--Text_Color, #00312d);
  font-family: Manrope;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.services-cards {
  margin-bottom: 2rem;
}

.no-results {
  color: #000;
  font-family: Manrope;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}
</style>
