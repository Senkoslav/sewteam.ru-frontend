<template>
  <v-container fluid class="charity-header">
    <v-row class="charity-header__row">
      <v-col cols="12" class="charity-header__content">
        <v-container class="charity-header__text-group">
          <h1 class="charity-header__title">Вместе мы можем больше!</h1>
          <p class="charity-header__subtitle">
            Помогите тем, кто нуждается, передав свои вещи на переработку.
          </p>
          <div>
            <v-btn
              variant="text"
              size="large"
              class="charity-header__button"
              @click="onClickButton()"
            >
              <span class="px-2 charity-header__button-text">Разместить запрос</span>
            </v-btn>
          </div>
        </v-container>
        <v-container class="charity-header__info-container">
          <v-row class="charity-header__info-row" justify="end">
            <v-col cols="auto">
                <v-btn variant="text" size="large" @click="onClickButton()">
                  <v-avatar size="24" class="me-4">
                    <v-icon color="#eafde7" size="24" icon="mdi:mdi-information-outline" />
                  </v-avatar>
                  <span class="charity-header__info-text">Где сдать вещи?</span>
                </v-btn>
                <v-btn variant="text" size="large" @click="onClickButton()">
                  <v-avatar size="24" class="me-4">
                    <v-icon color="#eafde7" size="24" icon="mdi:mdi-information-outline" />
                  </v-avatar>
                  <span class="charity-header__info-text">Инструкции</span>
                </v-btn>
            </v-col>
          </v-row>
        </v-container>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const onClickButton = () => {
  console.log(`Click`)
  router.push('/under-construction')
}
</script>

<style scoped>
.charity-header {
  display: flex;
  align-items: center;
  flex-direction: column;
  padding: 0;
}

.charity-header__row {
  width: 100%;
  padding: 0 16px;
  max-width: 1440px;
  margin: 0 auto;
}

.charity-header__content {
  border-radius: 32px;
  background-color: rgba(0, 0, 0, 0.3);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 40px;
  padding: 0;
  background-image: url('/charity/charity.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.charity-header__text-group {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 106px 80px 6px;
}

.charity-header__title {
  color: var(--Tetriary, #eafde7);
  font-family: Poppins;
  font-size: 32px;
  font-weight: 400;
  text-shadow: 0px 4px 4px rgba(0, 0, 0, 0.95);
}

.charity-header__subtitle {
  color: var(--Tetriary, #eafde7);
  font-family: Poppins;
  font-size: 16px;
  font-weight: 400;
  letter-spacing: 0.24px;
  text-shadow: 0px 4px 4px rgba(0, 0, 0, 0.95);
}

.charity-header__button {
  border-radius: 16px;
  background: var(--Button_Color, #3a7817);
}

.charity-header__button-text {
  color: var(--Tetriary, #eafde7);
  font-size: 16px;
  letter-spacing: 0.24px;
}

.charity-header__info-container {
  padding: 0 0 70px;
}

.charity-header__info-row {
  padding: 0 20px;
}

.charity-header__info-group {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 20px;
}

.charity-header__info-text {
  color: var(--Tetriary, #eafde7);
  font-size: 14px;
  font-weight: 400;
  letter-spacing: 0.21px;
  text-shadow: 0px 4px 4px rgba(0, 0, 0, 0.95);
}
</style>
