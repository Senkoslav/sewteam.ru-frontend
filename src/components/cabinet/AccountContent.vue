<template>
  <v-container fluid>
    <div class="account-title mb-4">Аккаунт</div>
    <v-row>
      <v-col cols="12" md="6">
        <v-card class="account-card pa-4" elevation="0">
          <v-card-title class="account-card-title">Регистрационные данные</v-card-title>
          <v-card-text>
            <v-row>
              <v-col cols="12">
                <v-text-field
                  v-model="email"
                  label="Email"
                  readonly
                  placeholder="ivan@domain.ru"
                  variant="outlined"
                  class="account-input-field"
                ></v-text-field>
              </v-col>
            </v-row>
            <v-form @submit.prevent="changePassword">
              <v-row>
                <v-col cols="6" class="pb-0">
                  <v-text-field
                    v-model="name"
                    label="Имя для чата"
                    readonly
                    placeholder="CoolPerson"
                    variant="outlined"
                    class="account-input-field"
                    required
                  ></v-text-field>
                </v-col>
                <v-col cols="6" class="pb-0">
                  <v-text-field
                    v-model="currentPassword"
                    label="Текущий пароль"
                    placeholder="***********"
                    variant="outlined"
                    type="password"
                    class="account-input-field"
                    required
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-row>
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="newPassword"
                    label="Новый пароль"
                    placeholder="***********"
                    variant="outlined"
                    type="password"
                    class="account-input-field"
                    :rules="passwordRules"
                    required
                  ></v-text-field>
                </v-col>
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="confirmNewPassword"
                    label="Повторите пароль"
                    placeholder="***********"
                    variant="outlined"
                    type="password"
                    class="account-input-field"
                    required
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-row>
                <v-col cols="6" class="pt-0 mt-0">
                  <v-btn color="primary" type="submit" :loading="isLoading" class="account-btn">
                    <span class="account-btn-text">Изменить пароль</span>
                  </v-btn>
                </v-col>
                <v-col cols="6" class="pt-0 mt-0">
                  <v-alert v-if="passwordError" type="error">{{ passwordError }}</v-alert>
                  <v-alert v-if="passwordSuccess" type="success"> Пароль успешно изменен </v-alert>
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="12" md="6">
        <v-card class="account-card pa-4" elevation="0">
          <v-card-title class="account-card-title">Платежные данные</v-card-title>
          <v-card-actions>
            <v-btn variant="text" class="account-btn" color="primary" @click="addPayData">
              <span class="account-btn-text">Добавить платежные данные</span>
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12" md="6">
        <v-card class="account-card pa-4" elevation="0">
          <v-card-title class="account-card-title">Настройка уведомлений</v-card-title>
          <v-card-text>
            <v-checkbox
              v-model="receiveNotifications"
              label="Получать уведомления по почте"
            ></v-checkbox>
          </v-card-text>
          <v-card-actions>
            <v-btn variant="text" class="account-btn" color="primary" @click="applyNotifications">
              <span class="account-btn-text">Применить</span>
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
      <v-col cols="12" md="6">
        <v-card class="account-card pa-4" elevation="0">
          <v-card-title class="account-card-title">Ваша роль: {{ getRoleName() }}</v-card-title>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { inject } from 'vue'
import type { AxiosInstance } from 'axios'
import { AxiosError } from 'axios'
import { notify } from '@kyvg/vue3-notification'
import { useStore } from '@/stores/store'

const store = useStore()

const axios = inject<AxiosInstance>('axios')

const router = useRouter()

const email = ref('')
const name = ref('')
const currentPassword = ref('')
const newPassword = ref('')
const confirmNewPassword = ref('')
const receiveNotifications = ref(false)
const passwordError = ref('')
const passwordSuccess = ref(false)
const isLoading = ref(false)

function getRoleName(): string {
  const role = store.userData?.role
  switch (role) {
    case 'CLIENT':
      return 'клиент'
    case 'SEAMSTRESS':
      return 'швея'
    case 'SELLER':
      return 'поставщик'
    case 'ADMIN':
      return 'админ'
    default:
      return 'неизвестная роль'
  }
}

onMounted(async () => {
  try {
    const response = await axios?.get('/api/me')
    if (!response) {
      throw new Error('Ошибка получения данных')
    }
    store.setUserData(response.data)
    email.value = response.data.email
    name.value = response.data.username
    receiveNotifications.value = response.data.receiveNotifications
  } catch (err) {
    if (axios && err instanceof AxiosError && err.response) {
      const errorMessage = err.response.data || 'Ошибка при загрузке данных.'
      notify({ text: errorMessage, type: 'error' })
    } else {
      notify({ text: 'Ошибка сети или приложения.', type: 'error' })
    }
    console.error('Ошибка загрузки данных:', err)
  }
})

const passwordRules = [
  (value: string) => {
    if (value?.length >= 8) return true
    return 'Пароль должен быть не менее 8 символов.'
  },
  // Add more rules as needed (e.g., require uppercase, lowercase, numbers, special characters)
]

const changePassword = async () => {
  passwordError.value = ''
  passwordSuccess.value = false
  isLoading.value = true

  if (newPassword.value !== confirmNewPassword.value) {
    passwordError.value = 'Пароли не совпадают'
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
    passwordSuccess.value = true
    notify({ text: 'Пароль успешно изменен!', type: 'success' })

    // Очищаем поля после успешной смены пароля
    currentPassword.value = ''
    newPassword.value = ''
    confirmNewPassword.value = ''
  } catch (err) {
    if (axios && err instanceof AxiosError && err.response) {
      const errorMessage = err.response.data || 'Ошибка при изменении пароля.'
      passwordError.value = errorMessage
      notify({ text: errorMessage, type: 'error' })
    } else {
      notify({ text: 'Ошибка сети или приложения.', type: 'error' })
    }
    console.error('Ошибка изменения пароля:', err)
  } finally {
    isLoading.value = false
  }
}

const addPayData = () => {
  console.log('Добавить платежные данные')
  // Add logic for adding payment data
  router.push('/under-construction')
}

const applyNotifications = async () => {
  try {
    if (!axios) {
      notify({ text: 'Ошибка: Axios не внедрён!', type: 'error' })
      return
    }
    await axios.put('/api/me/notifications', null, {
      params: { receiveNotifications: receiveNotifications.value },
    })
    notify({ text: 'Настройки уведомлений успешно изменены!', type: 'success' })
  } catch (err) {
    if (axios && err instanceof AxiosError && err.response) {
      const errorMessage = err.response.data || 'Ошибка при изменении настроек уведомлений.'
      notify({ text: errorMessage, type: 'error' })
    } else {
      notify({ text: 'Ошибка сети или приложения.', type: 'error' })
    }
    console.error('Ошибка изменения настроек уведомлений:', err)
  }
}
</script>

<style scoped>
.account-card {
  margin-bottom: 20px;
  border-radius: 32px;
}

.account-card-title {
  color: var(--Text_Color, #00312d);
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.36px;
}

.account-input-field {
  width: 100%;
  color: var(--Text_Color, #00312d);
  text-align: center;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.21px;
}

.account-title {
  color: var(--Text_Color, #00312d);
  font-size: 28px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.42px;
}

.account-btn {
  display: flex;
  padding: 10px 24px;
  justify-content: center;
  align-items: center;
  gap: 10px;
  align-self: stretch;
  border-radius: 16px;
  background: var(--Button_Color, #3a7817);
}

.account-btn-text {
  color: var(--Tetriary, #eafde7);
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 0.24px;
}
</style>
