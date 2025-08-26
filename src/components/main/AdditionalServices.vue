<template>
  <v-container>
    <h2 class="add-header mb-4">Дополнительные услуги</h2>
    <v-row>
      <v-col v-for="(step, index) in steps" :key="index" cols="12" sm="4">
        <v-card class="add-card px-6 pt-6" elevation="0">
          <v-img :src="serviceImages[step.id - 1]" v-if="serviceImages.length" class="add-img" />
          <v-card-item class="card-center">
            <v-card-title class="add-title py-3">{{ step.title }}</v-card-title>
          </v-card-item>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const serviceImages = ref<string[]>([])

async function loadServiceImages() {
  const modules = import.meta.glob<{ default: string }>('@/assets/service-*.png', { eager: true })
  const paths = Object.values(modules).map((mod) => mod.default)
  console.log(paths)
  serviceImages.value = paths
}

interface Step {
  id: number
  title: string
}

const steps = ref<Step[]>([
  {
    id: 1,
    title: 'Реставрация винтажных вещей',
  },
  {
    id: 2,
    title: 'Апсайклинг: превращение старого в новое',
  },
  {
    id: 3,
    title: 'Вышивка именных узоров',
  },
  {
    id: 4,
    title: 'Вязаные изделия на заказ',
  },
  {
    id: 5,
    title: 'Пошив кожгалантереи (сумки, ремни)',
  },
  {
    id: 6,
    title: 'Заказы крупных партий',
  },
])

const activeStep = ref(-1) // -1 means no step is initially active

onMounted(loadServiceImages)
</script>

<style scoped>
.add-header {
  color: var(--Main, #181b11);
  font-family: Poppins;
  font-size: 32px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.add-card {
  border-radius: 40px;
  background: var(--Tetriary, #eafde7);
}

.add-title {
  color: #181b11;
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: 0.24px;
  white-space: normal;
}

.add-img {
  border-radius: 20px;
  max-height: 200px;
}

/* Для экранов меньше, чем sm */
@media (max-width: 600px) {
  .card-center {
    text-align: center;
  }
}
</style>
