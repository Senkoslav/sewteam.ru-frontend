<template>
  <v-container>
    <v-row align="center" justify="space-around">
      <v-col cols="3">
        <span>Отправка изделия</span>
      </v-col>
      <v-col cols="3">
        <span>Заказ в работе</span>
      </v-col>
      <v-col cols="3">
        <span>Проверка изделия</span>
      </v-col>
      <v-col cols="3">
        <span>Получение изделия</span>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12">
        <v-progress-linear :model-value="progress" height="25" rounded color="green">
        </v-progress-linear>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
defineProps<{ progress: number }>()
</script>

<style scoped>
span {
  color: #7f8c8d;
}
</style>
