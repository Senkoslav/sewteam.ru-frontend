<script setup lang="ts">
import { ref } from 'vue'
import { inject } from 'vue'
import type { AxiosInstance } from 'axios'
import { AxiosError } from 'axios'
import { notify } from '@kyvg/vue3-notification'

const axios = inject<AxiosInstance>('axios')

const email = ref('')
const error = ref('')
const success = ref(false)
const isLoading = ref(false)

const valid = ref(false)

const rules = {
  email: (value: string) => {
    if (!value) return 'Введите Email'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Неверный формат Email'
    return true
  },
}

const requestPasswordReset = async () => {
  error.value = ''
  success.value = false
  isLoading.value = true

  try {
    if (!axios) {
      notify({ text: 'Ошибка: Axios не внедрён!', type: 'error' })
      return
    }

    await axios.post('/auth/forgot-password', {
      email: email.value,
    })

    success.value = true
    notify({ text: 'Инструкции по сбросу пароля отправлены на ваш email.', type: 'success' })
    email.value = '' // Очищаем поле после успешной отправки
  } catch (err) {
    if (axios && err instanceof AxiosError && err.response) {
      const errorMessage =
        err.response?.data?.message || 'Ошибка при отправке запроса на сброс пароля.'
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
  <v-container class="py-16">
    <v-form @submit.prevent="requestPasswordReset" v-model="valid">
      <v-text-field v-model="email" :rules="[rules.email]" label="Email" required></v-text-field>
      <v-btn :disabled="!valid" color="primary" type="submit" :loading="isLoading" class="my-2"
        >Сбросить пароль</v-btn
      >
      <v-alert v-if="error" type="error">{{ error }}</v-alert>
      <v-alert v-if="success" type="success"
        >Инструкции по сбросу пароля отправлены на ваш email.</v-alert
      >
    </v-form>
  </v-container>
</template>
