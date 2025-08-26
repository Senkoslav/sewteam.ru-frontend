<script setup lang="ts">
import { ref } from 'vue'
import { inject } from 'vue'
import type { AxiosInstance } from 'axios'
import { AxiosError } from 'axios'
import { notify } from '@kyvg/vue3-notification'

const axios = inject<AxiosInstance>('axios')

const currentPassword = ref('')
const newPassword = ref('')
const confirmNewPassword = ref('')
const error = ref('')
const success = ref(false)
const isLoading = ref(false)

const changePassword = async () => {
  error.value = ''
  success.value = false
  isLoading.value = true

  if (newPassword.value !== confirmNewPassword.value) {
    error.value = 'Пароли не совпадают'
    isLoading.value = false
    return
  }

  try {
    if (!axios) {
      notify({ text: 'Ошибка: Axios не внедрён!', type: 'error' })
      return
    }

    await axios.post('/api/change-password', {
      currentPassword: currentPassword.value,
      newPassword: newPassword.value,
      confirmNewPassword: confirmNewPassword.value,
    })
    success.value = true
    notify({ text: 'Пароль успешно изменен!', type: 'success' })

    // Очищаем поля после успешной смены пароля
    currentPassword.value = ''
    newPassword.value = ''
    confirmNewPassword.value = ''
  } catch (err) {
    if (axios && err instanceof AxiosError && err.response) {
      const errorMessage = err.response.data || 'Ошибка при изменении пароля.'
      error.value = errorMessage
      notify({ text: errorMessage, type: 'error' })
    } else {
      notify({ text: 'Ошибка сети или приложения.', type: 'error' })
    }
    console.error('Ошибка изменения пароля:', err)
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <v-form @submit.prevent="changePassword">
    <v-text-field
      v-model="currentPassword"
      label="Текущий пароль"
      type="password"
      required
    ></v-text-field>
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
    <v-btn color="primary" type="submit" :loading="isLoading">Изменить пароль</v-btn>
    <v-alert v-if="error" type="error">{{ error }}</v-alert>
    <v-alert v-if="success" type="success">Пароль успешно изменен</v-alert>
  </v-form>
</template>
