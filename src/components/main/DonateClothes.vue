<template>
  <v-container>
    <v-container class="donate-container">
      <v-card class="donate-card" variant="flat">
        <v-card-title class="donate-title">Эко-обмен: ваша одежда нужна!»</v-card-title>
        <v-card-text>
          <p class="donate-text">
            Сдайте ненужную одежду и получите скидку 10% на наши услуги. Мы переработаем её в новые
            вещи или передадим благотворительным фондам
          </p>
        </v-card-text>
        <v-card-actions>
          <v-btn variant="text" size="large" class="btn-ok" @click="onClickButton()">
            <span class="px-2 btn-text">Подробнее</span>
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-container>
  </v-container>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const onClickButton = () => {
  console.log(`Click`)
  router.push('/charity')
}
</script>

<style scoped>
.donate-container {
  background-image: url('/donate01.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  height: 200px; /* Устанавливаем высоту для больших экранов */
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
}

.donate-card {
  background-color: transparent; /* Делаем фон полностью прозрачным */
  width: 80%; /* Задаем ширину */
  max-width: none; /* Удаляем максимальную ширину */
}

.donate-title {
  color: #eafde7;
  font-family: Poppins;
  font-size: 32px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  white-space: normal;
}

.donate-text {
  color: #eafde7;
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}

.btn-ok {
  text-transform: none !important;
  border-radius: 16px;
  background: var(--Button_Color, #3a7817);
}

.btn-text {
  color: var(--Tetriary, #eafde7);
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  line-height: normal;
  letter-spacing: 0.24px;
}

/* Медиазапрос для экранов меньше, чем sm (600px) */
@media (max-width: 599px) {
  .donate-container {
    height: 400px; /* Устанавливаем высоту для маленьких экранов */
  }
  .donate-card {
    width: 100%; /*Займем 90% ширины*/
  }
}
</style>
