<template>
  <v-container fluid class="btn-bg">
    <v-row class="pt-6 pb-2">
      <v-btn variant="text" class="header-button" @click="onLogoClick">
        <v-img src="/logo.svg" alt="Логотип" class="header-image" />
      </v-btn>
    </v-row>

    <v-row>
      <v-col cols="12" md="4">
        <v-btn variant="plain" class="btn-caption" @click="onClickButton()">
          <span class="btn-caption-text mt-1 px-1 pt-1">Отправить запрос</span>
        </v-btn>
      </v-col>
      <v-col cols="12" md="4">
        <v-btn variant="plain" class="btn-caption" @click="onClickButton()">
          <span class="btn-caption-text mt-1 px-1 pt-1">Политика cookies</span>
        </v-btn>
      </v-col>
      <v-col cols="12" md="4">
        <v-btn variant="plain" class="btn-caption" @click="onClickButton()">
          <span class="btn-caption-text mt-1 px-1 pt-1">Политика конфиденциальности</span>
        </v-btn>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12" md="4">
        <v-row>
          <v-col cols="auto" class="pl-4">
            <v-avatar color="#00312D" :border="0">
              <v-icon icon="mdi:mdi-email" />
            </v-avatar>
          </v-col>
          <v-col cols="auto" align-self="center">
            <a class="btn-href" href="mailto:info@example.com">info@example.com</a>
          </v-col>
        </v-row>
      </v-col>

      <v-col cols="12" md="4">
        <v-row>
          <v-col cols="auto" class="pl-4">
            <v-avatar color="#00312D" :border="0">
              <v-icon icon="mdi:mdi-phone" />
            </v-avatar>
          </v-col>
          <v-col cols="auto" align-self="center">
            <a class="btn-href" href="tel:+71234567890">+7 (123) 456-78-90</a>
          </v-col>
        </v-row>
      </v-col>

      <v-col cols="12" md="4">
        <v-row>
          <v-col cols="auto" class="pl-4">
            <v-avatar color="#00312D" :border="0">
              <v-icon icon="mdi:mdi-map-marker" />
            </v-avatar>
          </v-col>
          <v-col cols="auto" align-self="center">
            <a class="btn-href" href="#" @click.prevent="toggleMapVisibility">Адрес</a>
          </v-col>
        </v-row>
      </v-col>
    </v-row>

    <v-row v-if="isMapVisible">
      <div style="position: relative; overflow: hidden; width: 100%">
        <a
          href="https://yandex.ru/maps/213/moscow/?utm_medium=mapframe&utm_source=maps"
          style="color: #eee; font-size: 12px; position: absolute; top: 0px"
          >Москва</a
        ><a
          href="https://yandex.ru/maps/geo/moskva/53000094/?ll=37.708737%2C55.736305&source=serp_navig&utm_medium=mapframe&utm_source=maps&z=10.8"
          style="color: #eee; font-size: 12px; position: absolute; top: 14px"
          >Москва — Яндекс Карты</a
        ><iframe
          src="https://yandex.ru/map-widget/v1/?ll=37.708737%2C55.736305&mode=search&ol=geo&ouri=ymapsbm1%3A%2F%2Fgeo%3Fdata%3DCgg1MzAwMDA5NBIa0KDQvtGB0YHQuNGPLCDQnNC-0YHQutCy0LAiCg2GeBZCFQEGX0I%2C&source=serp_navig&z=10.8"
          width="100%"
          height="400"
          frameborder="1"
          allowfullscreen="true"
          style="position: relative"
        ></iframe>
      </div>
    </v-row>

    <v-row class="pa-4">
      <v-divider></v-divider>
    </v-row>

    <v-row class="px-4 pb-8">
      <p class="btn-copyright">
        Copyright &copy; {{ new Date().getFullYear() }} - All rights Reserved
      </p>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { ref } from 'vue'

const router = useRouter()

// Добавляем реактивную переменную для отслеживания видимости карты
const isMapVisible = ref(false)

const onLogoClick = () => {
  router.push('/')
  console.log(`Clicked Logo`)
}

const onClickButton = () => {
  console.log(`Click`)
  router.push('/under-construction')
}

// Добавляем обработчик для переключения видимости карты
const toggleMapVisibility = () => {
  isMapVisible.value = !isMapVisible.value
  console.log(`Map visibility: ${isMapVisible.value}`)
}
</script>

<style scoped>
.header-button {
  filter: none !important; /* Отменяет любые фильтры */
  opacity: 1 !important; /* Устанавливает полную непрозрачность */
  height: 49px;
}

.btn-caption {
  white-space: normal !important; /* Разрешаем перенос текста */
  text-transform: none !important; /* Отменяем преобразование текста в верхний регистр */
  padding: 0px 0px; /* Добавляем отступы */
  height: auto;
  overflow-wrap: break-word; /* разрешает перенос слов */
  word-wrap: break-word;
}

.btn-caption-text {
  color: var(--Color-Gray-Gray-800, #00312d);
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
  white-space: normal;
}

.header-image {
  width: 57px;
  height: 49px;
}

.btn-href {
  color: var(--Color-Gray-Gray-800, #00312d);
  font-family: Poppins;
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.btn-copyright {
  color: var(--Color-Gray-Gray-500, #8e8e8e);
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.21px;
}

.btn-bg {
  background: var(--Color-Gray-Gray-200, #f5f5f5);
}
</style>
