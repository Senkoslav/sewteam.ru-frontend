<template>
  <v-container fluid class="faq-container">
    <v-card class="faq-card" elevation="0">
      <v-card-text>
        <v-row align="center" justify="center">
          <v-col cols="auto">
            <div class="faq-text-group mt-4">
              <h2 class="faq-title">Есть вопросы?</h2>
              <p class="faq-description">
                Вы можете написать в чат технической поддержки или найти Ваш вопрос в разделе F.A.Q
              </p>
            </div>
            <v-row align="center" justify="center" class="mb-2">
              <v-col cols="auto">
                <v-btn
                  color="buttoncolor"
                  class="faq-button me-4 mt-4"
                  rounded="lg"
                  @click="onClickButtonFaq()"
                >
                  Часто задаваемые вопросы
                </v-btn>
                <v-btn
                  color="buttoncolor"
                  class="faq-button mt-4"
                  rounded="lg"
                  @click="onClickButton()"
                >
                  Контакты
                </v-btn>
              </v-col>
            </v-row>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const onClickButtonFaq = () => {
  console.log(`Click`)
  router.push('/faq')
}

const onClickButton = () => {
  console.log(`Click`)
  router.push('/under-construction')
}
</script>

<style scoped>
.faq-container {
  padding: 20px;
  background-color: var(--dl-color-default-tetriary);
}

.faq-card {
  border-radius: 16px;
  background: var(--Tetriary, #eafde7);
}

.faq-text-group {
  text-align: left;
}

.faq-title {
  color: var(--Text_Color, #00312d);
  font-family: Poppins;
  font-size: 32px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.faq-description {
  color: var(--Text_Color, #00312d);
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}

.faq-buttons {
  display: flex;
  flex-direction: row;
  gap: 20px;
  justify-content: start;
}

.faq-button {
  border-radius: 16px;
  background: var(--Button_Color, #3a7817);
  color: var(--Tetriary, #eafde7);
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 0.24px;
}
</style>
