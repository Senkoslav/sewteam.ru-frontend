<template>
  <v-container class="d-flex align-center justify-center">
    <v-card class="pa-6 text-center" elevation="0">
      <v-card-title class="uc-title"> Данный раздел сервиса в разработке </v-card-title>
      <v-card-text>
        <p class="uc-text">Мы работаем над улучшением этого раздела. Скоро он будет доступен!</p>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script setup lang="ts"></script>

<style scoped>
.v-card {
  width: 100%;
}

.uc-title {
  color: #000;
  font-family: Poppins;
  font-size: 32px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  overflow-wrap: break-word; /* разрешает перенос слов */
  word-wrap: break-word;
  white-space: normal;
}

.uc-text {
  color: var(--Text_Color, #00312d);
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}
</style>
