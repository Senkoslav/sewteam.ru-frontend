<template>
  <v-row class="sewing-card">
    <v-col cols="2" sm="2" />
    <v-col cols="12" sm="4" class="sewing-left">
      <div v-if="smAndUp" class="pa-14"></div>
      <div class="text-group">
        <h2 class="text-header">Что вы хотите пошить?</h2>
        <p class="pb-6 text-desc">Поможем найти надежную швею для любых задач</p>
      </div>

      <v-form class="mt-4">
        <v-text-field
          v-model="inputText"
          placeholder="Введите название изделия или описание работы"
          variant="underlined"
          class="sewing-input"
        />
        <v-btn variant="text" size="large" class="btn-ok" @click="onClickButton()">
          <span class="px-2 btn-text">Начать заказ</span>
        </v-btn>
      </v-form>
      <div v-if="smAndUp" class="pb-16"></div>
    </v-col>

    <v-col cols="12" sm="4" class="sewing-right">
      <v-img src="/sewing01.png" alt="Что вы хотите пошить?" class="sewing-image" />
      <div class="sewing-rectangle"></div>
    </v-col>
    <v-col cols="2" sm="2" />
  </v-row>
</template>

<script setup lang="ts">
import { useDisplay } from 'vuetify'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const inputText = ref('')
const { smAndUp } = useDisplay()

const onClickButton = () => {
  console.log(`Текст из поля ввода: ${inputText.value}`)
  if (!inputText.value) {
    router.push('/services')
  } else {
    router.push('/services/category/' + inputText.value)
  }
}
</script>

<style scoped>
.text-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sewing-input {
  border-color: #d0d5dd;
  color: rgba(0, 49, 45, 0.5);
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.21px;
}

.v-input {
  padding: 0px;
}

.sewing-left {
  display: flex;
  flex-direction: column;
}

.sewing-right {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  height: 100%;
  position: relative;
}

.sewing-image {
  max-height: 360px;
  object-fit: cover;
  width: 100%;
  height: auto;
  z-index: 2;
  position: relative;
}

.sewing-rectangle {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 50%;
  background-color: #eafde7;
  border-radius: 24px;
  z-index: 1;
  margin: 12px;
}

.text-header {
  color: var(--Text_Color, #00312d);
  font-family: Poppins;
  font-size: 38px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.text-desc {
  color: var(--Text_Color, #00312d);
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

.sewing-card {
  margin: 1px;
  padding: 1px;
}
</style>
