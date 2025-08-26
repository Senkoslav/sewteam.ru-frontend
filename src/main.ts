import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

// Vuetify
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

import App from './App.vue'
import router from './router'
import api from './api/axios' // Импортируем настроенный экземпляр Axios
import type { AxiosInstance } from 'axios' // Все еще нужен импорт типа
import { myTheme } from './theme'

// Font Awesome
import {library} from '@fortawesome/fontawesome-svg-core'
import {FontAwesomeIcon} from '@fortawesome/vue-fontawesome'
import {fas} from '@fortawesome/free-solid-svg-icons'
import {far} from '@fortawesome/free-regular-svg-icons'
import {aliases, fa} from 'vuetify/iconsets/fa-svg'
import { mdi } from 'vuetify/iconsets/mdi'
import { faUserSecret } from '@fortawesome/free-solid-svg-icons'

import Notifications from '@kyvg/vue3-notification'

// import VueYandexMetrika from 'vue3-yandex-metrika'

import '@mdi/font/css/materialdesignicons.css'

library.add(fas)
library.add(far)
library.add(faUserSecret)

/**
 * Экземпляр Vuetify с пользовательскими компонентами и директивами.
 */
const vuetify = createVuetify({
  icons: {
    defaultSet: 'fa',
    aliases: {
        ...aliases,
        users: 'fas fa-user-secret',
    },
    sets: {
        fa,
        mdi
    }
},
components,
directives,
theme: {
  defaultTheme: 'myTheme',
  themes: {
    myTheme
  },
},
defaults: {
    VBtn: {
        style: 'text-transform: none !important;',
    },
},
})

/**
 * Настроенный экземпляр Axios для выполнения API запросов.
 * @type {AxiosInstance}
 */
const apiInstance = api; // переименовал для ясности

/**
 * Главный экземпляр приложения Vue. (Main Vue application instance)
 */
const app = createApp(App)

const pinia = createPinia()

app
.use(pinia)
.use(router)
.use(vuetify)
.use(Notifications)
/*
.use(VueYandexMetrika, {
  id: 100049590, // ID счетчика
  router, // Экземпляр роутера для автоматического отслеживания страниц
  // env: process.env.NODE_ENV, / / Для отправки данных только в production
  debug: process.env.NODE_ENV !== 'production', // Для вывода логов в консоль в режиме разработки
  clickmap: true,
  trackLinks: true,
  accurateTrackBounce: true,
  webvisor: true
}) */
.component('font-awesome-icon', FontAwesomeIcon)

app.config.globalProperties.$axios = apiInstance // Добавляем экземпляр Axios в глобальные свойства приложения
app.provide<AxiosInstance>('axios', apiInstance) // Указываем тип здесь

app.mount('#app')
