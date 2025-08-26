<script setup lang="ts">
// Компонент VerifyView.vue предназначен для управления процессом проверки электронной почты пользователей.
import { ref, onMounted, inject } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { AxiosError, type AxiosInstance } from 'axios'
import { notify } from '@kyvg/vue3-notification'

const route = useRoute()
const router = useRouter()
const axios = inject<AxiosInstance>('axios')

const error = ref('')
const success = ref(false)
const isLoading = ref(false)

const userId = route.params.userId as string
const token = route.params.token as string

onMounted(() => {
  if (!userId) {
    // Обработка отсутствующего пользователя, например, редирект на страницу ошибки
    error.value = 'Неверный или отсутствующий пользователь.'
    notify({ text: error.value, type: 'error' })
    // или
    // router.push('/error')
  }
  if (!token) {
    // Обработка отсутствующего токена, например, редирект на страницу ошибки
    error.value = 'Неверный или отсутствующий токен.'
    notify({ text: error.value, type: 'error' })
    // или
    // router.push('/error')
  }
})

const verify = async () => {
  if (!userId) return // Если пользователь отсутствует, прерываем выполнение
  if (!token) return // Если токен отсутствует, прерываем выполнение

  isLoading.value = true
  error.value = ''
  success.value = false
  try {
    if (!axios) {
      notify({ text: 'Ошибка: Axios не внедрён!', type: 'error' })
      return
    }

    await axios.get(`/verify/${userId}/${token}`)

    notify({ text: 'Успешно подтверждён', type: 'success' })
    success.value = true
    router.push('/login') // Перенаправляем пользователя на страницу входа
  } catch (err) {
    if (err instanceof Error) {
      error.value = err.message
      notify({ text: err.message, type: 'error' })
    } else if (axios && err instanceof AxiosError && err.response) {
      const errorMessage = err.response.data || 'Ошибка при подтверждении email.'
      error.value = errorMessage
      notify({ text: errorMessage, type: 'error' })
    } else {
      notify({ text: 'Ошибка сети или приложения.', type: 'error' })
    }
    console.error('Ошибка сброса пароля:', err)
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <v-form @submit.prevent="verify">
    <v-btn color="primary" type="submit" :loading="isLoading">Подтвердить email</v-btn>
    <v-alert v-if="error" type="error">{{ error }}</v-alert>
    <v-alert v-if="success" type="success">Email успешно подтверждён</v-alert>
  </v-form>
</template>
