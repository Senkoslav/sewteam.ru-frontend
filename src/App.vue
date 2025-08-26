<script setup lang="ts">
import { onUnmounted, ref, onMounted, provide, watch } from 'vue'
import { useStore } from '@/stores/store'
import { useJwt } from '@/composables/useJwt'
import { throttle } from 'lodash-es'
import { notify } from "@kyvg/vue3-notification";
import { useRoute, useRouter } from "vue-router";
import HeaderSection from '@/components/main/HeaderSection.vue'
import FooterSection from '@/components/main/FooterSection.vue'

const currentRoute = useRoute()

/**
 * Хранилище состояния приложения.
 */
const store = useStore()
const router = useRouter()

watch(() => store.isAuthenticated, (isAuth, wasAuth) => {
  if (wasAuth && !isAuth) router.push('/login-clients')
})

/**
 * Ширина экрана в пикселях.
 * @type {Ref<number>}
 */
const screenWidth = ref(window.innerWidth)

/**
 * Компонуемый объект для работы с JWT.
 */
const { userName, isNotLoggedIn } = useJwt()

/**
 * Функция для отображения ошибки с помощью уведомления.
 * @param {string} message - Текст сообщения об ошибке.
 */
const showError = (message: string) => {
  notify({
    title: 'Ошибка',
    text: message,
    type: 'error',
  })
}

/**
 * Объект для логирования событий в режиме разработки.
 */
const logger = {
  /**
   * Выводит сообщение в консоль, только если приложение запущено в режиме разработки.
   * @param {...unknown[]} args - Аргументы для вывода в консоль.
   */
  log: (...args: unknown[]) => {
    if (import.meta.env.DEV) {
      console.log('[App.vue]', ...args)
    }
  },
}

/**
 * Обработчик изменения размера окна с троттлингом.
 * Обновляет значение `screenWidth` при изменении размера окна, но не чаще, чем раз в 200 мс.
 */
const throttledResizeHandler = throttle(() => {
  screenWidth.value = window.innerWidth
}, 200)

// Хуки жизненного цикла

/**
 * Выполняется при монтировании компонента.
 * Добавляет слушатель события изменения размера окна.
 */
onMounted(() => {
  logger.log('JWT:', store.jwt)
  logger.log('isAuthenticated:', store.isAuthenticated)
  logger.log('Ширина экрана:', screenWidth.value)
  logger.log('Имя пользователя:', userName.value)

  // Загружаем пункты меню при старте приложения
  store.fetchNavigationItems()
  window.addEventListener('resize', throttledResizeHandler)
})

/**
 * Выполняется при размонтировании компонента.
 * Удаляет слушатель события изменения размера окна.
 */
onUnmounted(() => {
  window.removeEventListener('resize', throttledResizeHandler)
})

// Предоставление logger для компонентов-потомков
provide('logger', logger)
</script>

<template>
  <v-app>
    <notifications />

    <v-main>
      <HeaderSection />
      <router-view :key="currentRoute.fullPath" />
      <FooterSection />
    </v-main>

    <div class="development-notice">Сайт в разработке</div>
  </v-app>
</template>

<style scoped>
.development-notice {
  position: fixed;
  top: 10px;
  left: 60px;
  background-color: rgba(180, 18, 18, 0.7);
  color: white;
  padding: 5px 10px;
  border-radius: 5px;
  z-index: 1000; /* Чтобы надпись была поверх всего */
}

* {
  box-sizing: border-box;
}
</style>
