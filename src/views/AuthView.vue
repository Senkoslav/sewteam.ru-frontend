<script setup lang="ts">
import { inject, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter, type RouteLocationNamedRaw } from 'vue-router'
import { useStore } from '@/stores/store'
import type { AxiosInstance } from 'axios' // Импортируем тип
import axios from 'axios' // Импортируем сам axios

const axiosInstance = inject<AxiosInstance | undefined>('axios') // Тип с учетом возможного undefined

const route = useRoute()
const store = useStore()
const isRegister = ref(false)

const valid = ref(false)
const name = ref('')
const email = ref('')
const phone = ref('')
const password = ref('')
const showPassword = ref(false)
const router = useRouter()

const rules = {
  email: (value: string) => {
    if (!value) return 'Введите Email'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Неверный формат Email'
    return true
  },
}

const goToForgotPassword = () => {
  router.push({ name: 'RequestPasswordReset' } as RouteLocationNamedRaw)
}

const submit = async () => {
  if (axiosInstance) {
    try {
      if (!isRegister.value) {
        // Логика входа
        const response = await axiosInstance.post(
          '/auth/login',
          {
            usernameOrEmail: email.value,
            password: password.value,
          },
          {
            headers: {
              'Content-Type': 'application/json',
            },
            withCredentials: true,
          },
        )
        console.log('Успешный вход:', response.data)

        // Сохраняем токен в store
        store.setJwt(response.data.token) // Предполагаем, что сервер возвращает { token: '...' }
        store.setUserName(response.data.username)
        store.setUserEmail(response.data.email)

        await router.push('/') // Редирект на главную страницу после успешного входа
      } else {
        // Логика регистрации
        const response = await axiosInstance.post(
          '/auth/register',
          {
            username: name.value,
            email: email.value,
            role: 'CLIENT',
            phone: phone.value,
            password: password.value,
          },
          { withCredentials: false },
        )
        console.log('Успешная регистрация:', response.data)

        // Логика входа
        const responseLogin = await axiosInstance.post(
          '/auth/login',
          {
            usernameOrEmail: email.value,
            password: password.value,
          },
          {
            headers: {
              'Content-Type': 'application/json',
            },
            withCredentials: true,
          },
        )
        console.log('Успешный вход:', responseLogin.data)

        // Сохраняем токен в store
        store.setJwt(responseLogin.data.token) // Предполагаем, что сервер возвращает { token: '...' }
        store.setUserName(responseLogin.data.username)
        store.setUserEmail(responseLogin.data.email)

        await router.push('/')
      }
    } catch (error) {
      console.error('Ошибка:', error)
      // ... (логика обработки ошибок, например, вывод сообщения об ошибке)
      if (axios.isAxiosError(error) && error.response) {
        console.error('Данные ответа:', error.response.data)
        showErrorInComponent('Произошла ошибка: ' + error.response.data) // Отображение ошибки с данными ответа
      } else {
        showErrorInComponent('Произошла неизвестная ошибка: ' + error) // Отображение ошибки без данных ответа
      }
    }
  } else {
    console.error('Axios не внедрён!')
  }
}

const emit = defineEmits(['showError'])

const showErrorInComponent = (errorMessage: string) => {
  emit('showError', errorMessage)
}

const screenWidth = ref(window.innerWidth)

const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value
}

// Watch for window resize events to update screenWidth
watch(
  () => window.innerWidth,
  (newWidth) => {
    screenWidth.value = newWidth
  },
)

watch(route, () => {
  isRegister.value = route.name === 'register'
})

onMounted(() => {
  isRegister.value = route.name === 'register'
})
</script>

<template>
  <v-container fluid>
    <v-card class="mx-auto" :max-width="screenWidth < 600 ? '90vw' : '400'">
      <v-card-title>{{ isRegister ? 'Регистрация' : 'Вход' }}</v-card-title>
      <v-card-text>
        <v-form v-model="valid">
          <v-text-field v-if="isRegister" v-model="name" label="Имя" required></v-text-field>
          <v-text-field
            v-model="email"
            label="Email"
            required
            :rules="[rules.email]"
          ></v-text-field>
          <v-text-field
            v-if="isRegister"
            v-model="phone"
            label="Номер телефона"
            required
          ></v-text-field>
          <v-text-field
            v-model="password"
            label="Пароль"
            :type="showPassword ? 'text' : 'password'"
            required
            :append-icon="showPassword ? 'eye' : 'eye-slash'"
            @click:append="togglePasswordVisibility"
          ></v-text-field>

          <v-btn :disabled="!valid" color="primary" @click="submit">
            {{ isRegister ? 'Зарегистрироваться' : 'Войти' }}
          </v-btn>
        </v-form>
      </v-card-text>
      <v-card-actions v-if="!isRegister">
        <router-link :to="{ name: 'RequestPasswordReset' }">Забыл пароль</router-link>
      </v-card-actions>
    </v-card>
  </v-container>
</template>
