<template>
  <v-container>
    <v-container class="generation-container">
      <v-card class="generation-card" variant="flat">
        <v-card-title class="generation-title">Генерация изделия по фото</v-card-title>
        <v-card-text>
          <p class="generation-text">
            Загрузите изображение — система автоматически предложит варианты дизайна и материалов.
          </p>
        </v-card-text>
        <v-card-actions>
          <v-btn variant="text" size="large" class="btn-ok" @click="onClickButton()">
            <span class="px-2 btn-text">Сгенерировать одежду</span>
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
  router.push('/sewing-with-ai')
}
</script>

<style scoped>
.generation-container {
  background-image: url('/clothes01.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  height: 200px; /* Устанавливаем высоту для больших экранов */
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
}

.generation-card {
  background-color: transparent; /* Делаем фон полностью прозрачным */
  width: 80%; /* Задаем ширину */
  max-width: none; /* Удаляем максимальную ширину */
}

.generation-title {
  color: #eafde7;
  font-family: Poppins;
  font-size: 32px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  white-space: normal;
}

.generation-text {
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
  .generation-container {
    height: 450px; /* Устанавливаем высоту для маленьких экранов */
  }
  .generation-card {
    width: 100%; /*Займем 90% ширины*/
  }
}
</style>
