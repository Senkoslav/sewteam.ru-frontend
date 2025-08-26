<template>
  <v-container class="py-16">
    <v-row text-align="center">
      <v-col cols="12" md="6">
        <h2 class="adv-header">Преимущества нашего сервиса</h2>
      </v-col>
      <v-col cols="12" md="6" class="text-right">
        <v-btn-toggle v-model="text" rounded="xl" color="#3A7817" base-color="#EAFDE7" group>
          <v-btn value="client" class="adv-btn-active">Для клиентов</v-btn>
          <v-btn value="sewer" class="adv-btn-passive">Для швей</v-btn>
        </v-btn-toggle>
      </v-col>
    </v-row>

    <v-row>
      <v-col v-for="item in benefits" :key="item.title" cols="12" md="4" sm="6">
        <v-card elevation="0">
          <v-card-text class="text-center">
            <v-avatar color="#EAFDE7" size="70" avatar-border-color="#EAFDE7">
              <v-icon color="success-darken-2" size="40" :icon="`mdi:${item.icon}`"></v-icon>
            </v-avatar>
            <div class="avatar-title mt-2">{{ item.title }}</div>
            <div class="avatar-text mt-1">{{ item.description }}</div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const text = ref('client')

// Данные для преимуществ
const benefits = ref([
  {
    icon: 'mdi-thumb-up-outline',
    title: 'Удобство',
    description: 'Заказывайте услуги ателье онлайн, не выходя из дома.',
  },
  {
    icon: 'mdi-clock-outline',
    title: 'Экономия времени',
    description: 'Больше не нужно тратить время на поездки в ателье и ожидание в очереди.',
  },
  {
    icon: 'mdi-lock-outline',
    title: 'Прозрачность',
    description: 'Фиксированные цены и сроки выполнения работ',
  },
  {
    icon: 'mdi-check-outline',
    title: 'Гарантия качества',
    description: 'Мы работаем только с проверенными швеями',
  },
  {
    icon: 'mdi-map-marker-outline',
    title: 'Контроль',
    description: 'Отслеживайте статус вашего заказа в личном кабинете',
  },
  {
    icon: 'mdi-fullscreen',
    title: 'Простота',
    description: 'Интуитивно понятный интерфейс сайта',
  },
  {
    icon: 'mdi-percent',
    title: 'Партнерские программы',
    description: 'Воспользуйтесь скидками и специальными предложениями от наших партнеров',
  },
  {
    icon: 'mdi-handshake-outline',
    title: 'Выбор',
    description: 'Найдите швею с подходящим рейтингом и опытом работы',
  },
  {
    icon: 'mdi-gift-outline',
    title: 'Бонусная программа',
    description: 'Получайте бонусы за каждый выполненный заказ',
  },
])
</script>

<style scoped>
.adv-header {
  color: var(--Text_Color, #00312d);
  font-family: Poppins;
  font-size: 32px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.adv-btn-active {
  text-transform: none !important;
  color: var(--Color-Gray-Gray-200, #f5f5f5);
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: 0.24px;
}

.adv-btn-passive {
  text-transform: none !important;
  color: var(--Color-Gray-Gray-800, #1a1a1a);
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: 0.24px;
}

.avatar-title {
  color: var(--Text_Color, #00312d);
  text-align: center;
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 0.24px;
}

.avatar-text {
  overflow: hidden;
  color: var(--Text_Color, #00312d);
  text-align: center;
  text-overflow: ellipsis;
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}
</style>
