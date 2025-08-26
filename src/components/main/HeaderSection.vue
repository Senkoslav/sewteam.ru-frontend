<template>
  <v-container fluid v-if="xs" mobile-breakpoint="580">
    <v-row justify="space-between" class="header-row">
      <v-col cols="auto" class="header-col">
        <v-btn variant="plain" class="header-button" @click="onBurgerClick">
          <v-img src="/burger.svg" alt="Меню" class="header-image" />
        </v-btn>
      </v-col>

      <v-col cols="auto" class="header-col">
        <v-btn variant="plain" class="header-button" @click="onLogoClick">
          <v-img src="/logo.svg" alt="Логотип" class="header-image" />
        </v-btn>
      </v-col>

      <v-col cols="auto" class="header-col">
        <AvatarMenu />
      </v-col>
    </v-row>

    <!-- Диалоговое окно для полноэкранного меню -->
    <v-dialog v-model="dialogVisible" fullscreen>
      <MenuFull @close-dialog="closeDialog" />
    </v-dialog>
  </v-container>

  <v-container v-else class="header-section-container">
    <v-row justify="center" class="navigation-row">
      <v-col cols="auto">
        <v-btn variant="plain" class="header-button" @click="onLogoClick">
          <v-img src="/logo.svg" alt="Логотип" class="header-image" />
        </v-btn>
      </v-col>

      <v-col cols="auto" class="navigation-buttons">
        <v-btn
          v-for="item in navigationItems"
          :key="item.title"
          variant="text"
          class="nav-button page-button"
          @click="onPageButtonClick(item.route)"
          :class="{ 'page-button--active': route.path === item.route }"
        >
          {{ item.title }}
        </v-btn>
      </v-col>

      <v-col cols="auto" class="navigation-buttons">
        <AvatarMenu />
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { useDisplay } from 'vuetify'
import { ref } from 'vue'
import MenuFull from '@/components/ui/MenuFull.vue';
import { useRouter, useRoute } from 'vue-router';
import AvatarMenu from '@/components/ui/AvatarMenu.vue';
import { useStore } from '@/stores/store';
import { storeToRefs } from 'pinia';

const router = useRouter()
const route = useRoute()
const store = useStore()
const { navigationItems } = storeToRefs(store)

const { xs } = useDisplay()
const dialogVisible = ref(false) // Переменная для управления видимостью диалога

const onBurgerClick = () => {
  dialogVisible.value = !dialogVisible.value
  console.log(`Clicked: ` + dialogVisible.value)
}

const onLogoClick = () => {
  router.push('/')
  console.log(`Clicked Logo`)
}

const onPageButtonClick = (route: string) => {
  router.push(route)
  console.log(`Clicked Page Button, route: ${route}`)
}

const closeDialog = () => {
  dialogVisible.value = false
  console.log(`Clicked close dialog`)
}
</script>

<style scoped>
:root {
  --text-color-dark: #00312d;
  --text-color-light: #000;
  --button-background-light: rgba(255, 255, 255, 0.1);
  --border-radius: 8px;
}

.header-section-container {
  padding-top: 16px;
  padding-bottom: 16px;
}

.navigation-row {
  flex-wrap: wrap;
  justify-content: center;
  gap: 16px;
}

.navigation-buttons {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
}

.nav-button {
  white-space: normal !important;
  text-transform: none !important;
  padding: 8px 12px;
  min-width: auto;
  border-radius: var(--border-radius);
  height: auto;
}

.break-word {
  overflow-wrap: break-word;
  word-wrap: break-word;
}

.login-button {
  background-color: var(--button-background-light) !important;
  color: var(--text-color-dark);
  letter-spacing: normal;
  font-family: Manrope;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
}

.page-button {
  background-color: var(--button-background-light) !important;
  color: var(--text-color-light);
  letter-spacing: normal;
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}

.page-button--active {
  color: var(--v-theme-primary) !important;
  background-color: lightgray !important;
  font-family: Manrope;
  font-size: 18px;
  font-style: bold;
  font-weight: 900;
}

.header-button {
  filter: none !important;
  opacity: 1 !important;
  height: 49px;
  padding: 0px;
  margin: 0px;
}

.header-image {
  width: 57px;
  height: 49px;
}

.header-row {
  flex-wrap: nowrap;
}

.header-col {
  padding: 0px;
  margin: 0px;
}
</style>
