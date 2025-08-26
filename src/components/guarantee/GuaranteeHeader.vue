<template>
  <v-container fluid class="guarantee-header">
    <v-row class="guarantee-header__row">
      <v-col cols="12" class="guarantee-header__content">
        <v-container class="guarantee-header__text-group">
          <h1 class="guarantee-header__title">Закажите пошив без лишних переживаний!</h1>
          <p class="guarantee-header__subtitle">
            Наша комплексная страховка защищает ваш заказ от от брака, несоответствия и невыполнения
            заказа
          </p>
          <div>
            <v-btn
              variant="text"
              size="large"
              class="guarantee-header__button"
              @click="showDialog = true"
            >
              <span class="px-2 guarantee-header__button-text">Подробнее</span>
            </v-btn>
            <DialogMini v-model="showDialog" title="Условия гарантии">
              <p>Страхование предоставляется: [Полное название страховой компании].</p>
              <br />
              <p>Лицензия: [Полное название лицензирующего органа] № [Номер лицензии] от [Дата выдачи].</p>
              <br />
              <p>Официальный сайт: [Ссылка на сайт страховой компании].</p>
              <br />
              <p>
                Страховые случаи: [Более подробное описание покрываемых случаев, например, «включают
                брак ткани, неровные швы, несоответствие размеров и невыполнение заказа»]. Порядок
                действий: [Подробная инструкция по подаче заявки и срокам рассмотрения]. Юридическое
                примечание: Сервис действует в рамках договора со страховой компанией. Пользователи
                соглашаются с условиями страхования при оформлении заказа.
              </p>
            </DialogMini>
          </div>
        </v-container>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import DialogMini from '@/components/ui/DialogMini.vue'
import { ref } from 'vue'

const showDialog = ref(false)
</script>

<style scoped>
.guarantee-header {
  display: flex;
  align-items: center;
  flex-direction: column;
  padding: 0;
  margin: 0;
}

.guarantee-header__row {
  width: 100%;
  max-width: 1440px;
  padding: 0 16px;
  margin: 0 auto;
}

.guarantee-header__content {
  border-radius: 32px;
  background-color: rgba(0, 0, 0, 0.3);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 40px;
  padding: 0;
  margin: 0;
  background-image: url('/warranty/warranty01.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.guarantee-header__text-group {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 20px;
  width: 80%;
}

.guarantee-header__title {
  color: var(--Tetriary, #eafde7);
  font-family: Poppins;
  font-size: 32px;
  font-weight: 400;
  text-shadow: 0px 4px 4px rgba(0, 0, 0, 0.95);
}

.guarantee-header__subtitle {
  color: var(--Tetriary, #eafde7);
  font-family: Poppins;
  font-size: 16px;
  font-weight: 400;
  letter-spacing: 0.24px;
  text-shadow: 0px 4px 4px rgba(0, 0, 0, 0.95);
}

.guarantee-header__button {
  border-radius: 16px;
  background: var(--Button_Color, #3a7817);
}

.guarantee-header__button-text {
  color: var(--Tetriary, #eafde7);
  font-size: 16px;
  letter-spacing: 0.24px;
}
</style>
