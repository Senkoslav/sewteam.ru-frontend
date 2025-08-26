<template>
  <v-container class="charity-process py-10">
    <v-row class="charity-process__header">
      <v-col cols="12">
        <h2 class="charity-process__title">Процесс</h2>
        <p class="charity-process__subtitle">Текстовое описание процесса с основными шагами.</p>
      </v-col>
    </v-row>
    <v-row class="charity-process__carousel ma-0">
      <v-col cols="12" class="d-flex">
        <v-card
          v-for="(step, index) in steps"
          :key="index"
          class="charity-process__step mx-1"
          :class="{ 'charity-process__step--last': index === steps.length - 1 }"
          variant="tonal"
        >
          <v-card-item
            v-if="index !== steps.length - 1"
            :style="{
              backgroundImage: `url(${step.url})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }"
            class="charity-process__step-item"
          >
            <v-card-title class="charity-process__step-title">
              <v-row align="center">
                <v-col cols="auto">
                  <div class="charity-process__step-number">
                    <span class="charity-process__step-number-text">{{ index + 1 }}</span>
                  </div>
                </v-col>
                <v-col cols="auto">
                  {{ step.title }}
                </v-col>
              </v-row>
            </v-card-title>
            <v-card-text class="charity-process__step-text mt-4 px-0">
              {{ step.description }}
            </v-card-text>
          </v-card-item>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Step {
  title: string
  url: string
  description: string
}

const steps = ref<Step[]>([
  {
    title: 'Создание запроса',
    url: '/charity/process-1.jpg',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation',
  },
  {
    title: 'Сдача вещей',
    url: '/charity/process-2.jpg',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation',
  },
  {
    title: 'Обработка вещей',
    url: '/charity/process-3.jpg',
    description:
      'consectetur adipiscing elit, Lorem ipsum dolor sit amet, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation',
  },
  {
    title: '',
    url: '/charity/process-last.jpg',
    description: '',
  },
])
</script>

<style scoped>
.charity-process {
  display: flex;
  flex-direction: column;
  align-items: start;
  width: 100%;
}

.charity-process__header {
  width: 100%;
  max-width: 1440px;
  margin-bottom: 20px;
}

.charity-process__title {
  color: var(--Text_Color, #00312d);
  font-family: Poppins;
  font-size: 32px;
  font-weight: 400;
}

.charity-process__subtitle {
  color: var(--Text_Color, #00312d);
  font-size: 16px;
  font-weight: 400;
  letter-spacing: 0.24px;
}

.charity-process__carousel {
  width: 100%;
  overflow-x: auto;
  padding: 0 100px;
}

.charity-process__step {
  background-color: rgba(0, 0, 0, 0.3);
  border-radius: 16px;
  width: 430px;
  min-width: 430px;
  height: 285px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 0;
}

.charity-process__step-item {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 41px;
}

.charity-process__step--last {
  width: 56px;
  min-width: 56px;
  background-color: transparent;
  padding: 0;
  background-image: url('/charity/process-last.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.charity-process__step-number {
  display: flex;
  width: 70px;
  height: 70px;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 6px;
  background: #fff;
}
.charity-process__step-number-text {
  color: var(--Text_Color, #00312d);
  font-size: 48px;
  font-weight: 700;
}

.charity-process__step-title {
  color: var(--Tetriary, #eafde7);
  font-size: 24px;
  font-weight: 400;
  letter-spacing: 0.36px;
}

.charity-process__step-text {
  color: #fff;
  font-size: 16px;
  font-weight: 400;
  letter-spacing: 0.24px;
}

/* Стили для скроллбара */
.charity-process__carousel::-webkit-scrollbar {
  height: 12px;
}

.charity-process__carousel::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}

.charity-process__carousel::-webkit-scrollbar-thumb {
  background: #eafde7;
  border-radius: 10px;
}

.charity-process__carousel::-webkit-scrollbar-thumb:hover {
  background: #3a7817;
}
</style>
