<template>
  <v-container>
    <h2 class="review-header my-8">Отзывы о платформе</h2>

    <v-slide-group :show-arrows="false" center-active>
      <v-slide-item v-for="(review, index) in reviews" :key="index" class="mr-2">
        <v-card class="pa-2 review-card" width="400" elevation="0">
          <v-container>
            <v-row>
              <v-col cols="12" class="pb-0">
                <v-rating
                  :model-value="5"
                  readonly
                  color="amber"
                  size="small"
                  density="compact"
                ></v-rating>
              </v-col>
            </v-row>
            <v-row class="mt-0">
              <v-col cols="auto">
                <p class="review-text mt-2">{{ review.text }}</p>
              </v-col>
            </v-row>
            <v-row>
              <v-col cols="auto" class="pt-0">
                <v-avatar color="#EADDFF" :border="0" class="pa-0 ma-0">
                  <v-img src="avatar01.svg" />
                </v-avatar>
              </v-col>
              <v-col cols="auto">
                <v-row>
                  <div class="review-author">
                    {{ review.author }}
                  </div>
                </v-row>
                <v-row>
                  <div class="review-date">{{ review.date }}</div>
                </v-row>
              </v-col>
            </v-row>
          </v-container>
        </v-card>
      </v-slide-item>
    </v-slide-group>
  </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Review {
  text: string
  author: string
  date: string
}

const reviews = ref<Review[]>([
  {
    text: '1. Обратилась со срочной работой, необходимо было в кратчайшие сроки укоротить платье. Очень рада была такому сервису - через час уже платье было готово. Спасибо вам большое и побольше благодарных вам клиентов.',
    author: 'Алия В.',
    date: '14 января 2025 г.',
  },
  {
    text: '2. Обратилась со срочной работой, необходимо было в кратчайшие сроки укоротить платье. Очень рада была такому сервису - через час уже платье было готово. Спасибо вам большое и побольше благодарных вам клиентов.',
    author: 'Алия В.',
    date: '14 января 2025 г.',
  },
  {
    text: '3. Обратилась со срочной работой, необходимо было в кратчайшие сроки укоротить платье. Очень рада была такому сервису - через час уже платье было готово. Спасибо вам большое и побольше благодарных вам клиентов.',
    author: 'Алия В.',
    date: '14 января 2025 г.',
  },
])
</script>

<style scoped>
.review-header {
  color: var(--Main, #181b11);
  font-family: Poppins;
  font-size: 32px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.review-card {
  border-radius: 40px;
  border: 1px solid var(--Accent_Utah, #98e36e);
}

.review-text {
  color: #181b11;
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}

.review-author {
  color: #181b11;
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 0.24px;
}

.review-date {
  color: rgba(24, 27, 17, 0.5);
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.21px;
}
</style>
