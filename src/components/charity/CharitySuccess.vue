<template>
  <v-container>
    <h2 class="review-header my-8">Истории успеха</h2>

    <v-slide-group :show-arrows="false" center-active>
      <v-slide-item v-for="(review, index) in reviews" :key="index" class="mr-2">
        <v-card class="px-2 review-card" width="400" elevation="0">
          <v-container>
            <v-row>
              <v-col cols="auto">
                <p class="review-text">{{ review.text }}</p>
              </v-col>
            </v-row>
            <v-row align="baseline">
              <v-col cols="auto" class="pt-0">
                <v-avatar color="#EADDFF" :border="0">
                  <v-img :src="review.url" />
                </v-avatar>
              </v-col>
              <v-col cols="auto">
                <v-row>
                  <div class="review-author">
                    {{ review.author }}
                  </div>
                </v-row>
              </v-col>
            </v-row>
            <v-row class="my-0">
              <v-col cols="auto">
                <span class="review-more">Подробнее</span>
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
  url: string
}

const reviews = ref<Review[]>([
  {
    text: 'Обратилась со срочной работой, необходимо было в кратчайшие сроки укоротить платье. Очень рада была такому сервису - через час уже платье было готово. Спасибо вам большое и побольше благодарных вам клиентов.',
    author: 'John D.',
    url: '/charity/avatar-1.png',
  },
  {
    text: 'Обратилась со срочной работой, необходимо было в кратчайшие сроки укоротить платье. Очень рада была такому сервису - через час уже платье было готово. Спасибо вам большое и побольше благодарных вам клиентов.',
    author: 'Sarah T.',
    url: '/charity/avatar-2.png',
  },
  {
    text: 'Обратилась со срочной работой, необходимо было в кратчайшие сроки укоротить платье. Очень рада была такому сервису - через час уже платье было готово. Спасибо вам большое и побольше благодарных вам клиентов.',
    author: 'Steve H.',
    url: '/charity/avatar-3.png',
  },
  {
    text: 'Обратилась со срочной работой, необходимо было в кратчайшие сроки укоротить платье. Очень рада была такому сервису - через час уже платье было готово. Спасибо вам большое и побольше благодарных вам клиентов.',
    author: 'Steve H.',
    url: '/charity/avatar-3.png',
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
  background: var(--Tetriary, #eafde7);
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

.review-more {
  color: #000;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.21px;
  text-decoration-line: underline;
  text-decoration-style: solid;
  text-decoration-skip-ink: none;
  text-decoration-thickness: auto;
  text-underline-offset: auto;
  text-underline-position: from-font;
}
</style>
