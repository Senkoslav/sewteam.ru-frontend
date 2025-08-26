<template>
  <v-container class="d-flex align-center justify-center">
    <v-card max-width="500" class="pa-6 text-center">
      <v-card-title class="text-h2 font-weight-bold">404</v-card-title>
      <v-card-subtitle class="text-h5">Страница не найдена</v-card-subtitle>
      <v-card-text> Извините, страница, которую вы ищете, не существует. </v-card-text>
      <v-card-actions class="justify-center">
        <v-btn color="primary" variant="tonal" @click="goToHome">На главную</v-btn>
      </v-card-actions>
    </v-card>
  </v-container>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const goToHome = () => {
  router.push('/')
}
</script>

<style scoped></style>
