<template>
  <v-container class="how-works-section">
    <v-row>
      <v-col cols="12">
        <h2 class="how-works-section__title">Как это работает?</h2>
      </v-col>
    </v-row>
    <v-row>
      <v-col v-for="(step, index) in steps" :key="index" cols="12" md="6">
        <v-card class="how-works-card" elevation="0">
          <v-card-item>
            <v-row>
              <v-col cols="auto">
                <div class="how-works-card__number_div">
                  <span class="how-works-card__number">
                    {{ index + 1 }}
                  </span>
                </div>
              </v-col>
              <v-col cols="8">
                <div class="how-works-card__text-block">
                  <div class="how-works-card__text-title">
                    {{ step.title }}
                  </div>
                  <div class="how-works-card__text-description">
                    {{ step.description }}
                  </div>
                </div>
              </v-col>
            </v-row>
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
  description: string
}

const steps = ref<Step[]>([
  {
    title: 'Перед началом работы',
    description:
      'Швея осматривает вещь на предмет дефектов и согласовывает с клиентом (если нужно)',
  },
  {
    title: 'Перед началом работы',
    description:
      'Швея осматривает вещь на предмет дефектов и согласовывает с клиентом (если нужно)',
  },
  {
    title: 'Перед началом работы',
    description:
      'Швея осматривает вещь на предмет дефектов и согласовывает с клиентом (если нужно)',
  },
  {
    title: 'Перед началом работы',
    description:
      'Швея осматривает вещь на предмет дефектов и согласовывает с клиентом (если нужно)',
  },
  {
    title: 'Перед началом работы',
    description:
      'Швея осматривает вещь на предмет дефектов и согласовывает с клиентом (если нужно)',
  },
  {
    title: 'Перед началом работы',
    description:
      'Швея осматривает вещь на предмет дефектов и согласовывает с клиентом (если нужно)',
  },
])
</script>

<style scoped>
.how-works-section {
}

.how-works-section__title {
  color: var(--Main, #181b11);
  font-family: Poppins;
  font-size: 32px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.how-works-card {
  border-radius: 16px;
  border: 2px solid var(--Tetriary, #eafde7);
}

.how-works-card__number {
  color: var(--Text_Color, #00312d);
  font-size: 66px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 0.99px;
}

.how-works-card__text-block {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.how-works-card__text-title {
  color: var(--Text_Color, #00312d);
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 0.24px;
}

.how-works-card__text-description {
  color: var(--Text_Color, #00312d);
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
  overflow-wrap: break-word; /* разрешает перенос слов */
  word-wrap: break-word;
}

.how-works-card__number_div {
  display: flex;
  width: 127.091px;
  height: 99.857px;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
  aspect-ratio: 127.09/99.86;
  border-radius: 6px;
  background: var(--Tetriary, #eafde7);
}
</style>
