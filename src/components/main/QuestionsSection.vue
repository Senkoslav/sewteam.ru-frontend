<template>
  <v-container>
    <v-sheet class="quest-box pa-6 mt-8">
      <v-container :class="containerClasses">
        <h2 class="quest-header mb-4">Есть вопросы?</h2>
        <p class="quest-text pb-6">
          Вы можете написать в чат технической поддержки или найти Ваш вопрос в разделе F.A.Q
        </p>
        <v-row flex>
          <v-col cols="auto">
            <v-btn variant="text" size="large" class="quest-btn" @click="onClickButtonFaq()">
              <span class="quest-btn-text ma-1 pa-1">Часто задаваемые вопросы</span>
            </v-btn>
          </v-col>
          <v-col cols="auto">
            <v-btn variant="text" size="large" class="quest-btn" @click="onClickButton()">
              <span class="quest-btn-text ma-1 pa-1">Контакты</span>
            </v-btn>
          </v-col>
        </v-row>
      </v-container>
    </v-sheet>
  </v-container>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useDisplay } from 'vuetify'
import { useRouter } from 'vue-router'

const router = useRouter()

const onClickButtonFaq = () => {
  console.log(`Click Faq`)
  router.push('/faq')
}

const onClickButton = () => {
  console.log(`Click`)
  router.push('/under-construction')
}

// Получаем информацию о размере экрана
const { smAndDown } = useDisplay()

// Динамически определяем классы для v-container
const containerClasses = computed(() => {
  return smAndDown.value ? 'px-1 mx-1' : 'px-16 mx-16'
})
</script>

<style scoped>
.quest-box {
  border-radius: 16px;
  background: var(--Tetriary, #eafde7);
}

.quest-header {
  color: var(--Text_Color, #00312d);
  font-family: Poppins;
  font-size: 32px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.quest-text {
  color: var(--Text_Color, #00312d);
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}

.quest-btn {
  text-transform: none !important;
  border-radius: 16px;
  background: var(--Button_Color, #3a7817);
  height: auto;
}

.quest-btn-text {
  color: var(--Tetriary, #eafde7);
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: 0.24px;
  white-space: normal;
}
</style>
