<script setup lang="ts">
import { ref, onMounted, inject } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { AxiosError, type AxiosInstance } from 'axios'
import { notify } from '@kyvg/vue3-notification'

const route = useRoute()
const router = useRouter()
const axios = inject<AxiosInstance>('axios')

const newPassword = ref('')
const confirmNewPassword = ref('')
const error = ref('')
const success = ref(false)
const isLoading = ref(false)

const token = route.params.token as string

onMounted(() => {
  if (!token) {
    // Обработка отсутствующего токена, например, редирект на страницу ошибки
    error.value = 'Неверный или отсутствующий токен.'
    notify({ text: error.value, type: 'error' })
    // или
    // router.push('/error')
  }
})

const resetPassword = async () => {
  if (!token) return // Если токен отсутствует, прерываем выполнение

  isLoading.value = true
  error.value = ''
  success.value = false
  try {
    if (!axios) {
      notify({ text: 'Ошибка: Axios не внедрён!', type: 'error' })
      return
    }
    if (newPassword.value !== confirmNewPassword.value) {
      throw new Error('Пароли не совпадают')
    }

    await axios.post(`/auth/reset-password/${token}`, {
      newPassword: newPassword.value,
      confirmNewPassword: confirmNewPassword.value,
    })

    notify({ text: 'Успешно сброшен', type: 'success' })
    success.value = true
    router.push('/login') // Перенаправляем пользователя на страницу входа
  } catch (err) {
    if (err instanceof Error) {
      error.value = err.message
      notify({ text: err.message, type: 'error' })
    } else if (axios && err instanceof AxiosError && err.response) {
      const errorMessage = err.response.data || 'Ошибка при сбросе пароля.'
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
  <v-form @submit.prevent="resetPassword">
    <v-text-field
      v-model="newPassword"
      label="Новый пароль"
      type="password"
      required
    ></v-text-field>
    <v-text-field
      v-model="confirmNewPassword"
      label="Подтвердите новый пароль"
      type="password"
      required
    ></v-text-field>
    <v-btn color="primary" type="submit" :loading="isLoading">Сбросить пароль</v-btn>
    <v-alert v-if="error" type="error">{{ error }}</v-alert>
    <v-alert v-if="success" type="success">Пароль успешно сброшен</v-alert>
  </v-form>
</template>
