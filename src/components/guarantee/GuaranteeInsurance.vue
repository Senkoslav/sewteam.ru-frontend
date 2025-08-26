<template>
  <v-container class="guarantee-section">
    <v-row justify="center">
      <v-col cols="12">
        <h2 class="guarantee-section__title">Что покрывает страховка</h2>
      </v-col>
    </v-row>
    <v-row justify="center" class="guarantee-section__cards">
      <v-col cols="12" md="3" v-for="item in guaranteeItems" :key="item.title">
        <v-card class="guarantee-card" elevation="0">
          <v-card-item>
            <div class="guarantee-card__image">
              <v-img :src="item.image" contain></v-img>
            </div>
            <v-card-title class="guarantee-card__title pt-3 pb-1">
              {{ item.title }}
            </v-card-title>
          </v-card-item>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface GuaranteeItem {
  title: string
  image: string
}

const guaranteeItems = ref<GuaranteeItem[]>([
  {
    title: 'Брак, неровности, повреждения',
    image: '/warranty/defect.svg',
  },
  {
    title: 'Несоответствие размерам, фасону',
    image: '/warranty/incongruity.svg',
  },
  {
    title: 'Невыполнение заказа',
    image: '/warranty/nonfulfillment.svg',
  },
])
</script>

<style scoped>
.guarantee-section {
  padding-top: 40px;
  padding-bottom: 40px;
}

.guarantee-section__title {
  color: var(--Main, #181b11);
  font-family: Poppins;
  font-size: 32px;
  font-weight: 400;
  line-height: normal;
}

.guarantee-section__cards {
  gap: 36px;
}

.guarantee-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  border-radius: 16px;
  background: var(--Tetriary, #eafde7);
}

.guarantee-card__title {
  color: var(--Text_Color, #00312d);
  font-size: 16px;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 0.24px;
  text-align: center;
  white-space: normal;
}

.guarantee-card__image {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 80px;
}
</style>
