<script setup lang="ts">
import { ref, watch, inject } from 'vue'
import { useRouter, type RouteLocationNamedRaw } from 'vue-router'
import { useStore } from '@/stores/store'
import type { UserRegistrationDto } from '@/types/user'
import { notify } from '@kyvg/vue3-notification'
import type { AxiosInstance } from 'axios'
import { AxiosError } from 'axios'

interface Props {
  isRegister: boolean
  typeLogin: string
}

const axios = inject<AxiosInstance>('axios')

const props = defineProps<Props>()
const store = useStore()
const router = useRouter()

const userTypeMap = {
  clients: 'клиента',
  seamstresses: 'швеи',
  seller: 'поставщика',
}

const phoneRules = [
  (value: string) => {
    if (value?.length === 12) return true
    return 'Номер телефона должен содержать 12 символов.'
  },
  (value: string) => {
    if (/^\+7\d{10}$/.test(value)) return true
    return 'Неверный формат номера телефона. Пример: +79999999999'
  },
]

const valid = ref(false)
const name = ref('')
const email = ref('')
const phone = ref('')
const password = ref('')
const showPassword = ref(false)
const error = ref('')

const rules = {
  email: (value: string) => {
    if (!value) return 'Введите Email'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Неверный формат Email'
    return true
  },
  password: (value: string) => {
    if (!value) return 'Введите Пароль'
    return true
  },
}

const goToForgotPassword = () => {
  router.push({ name: 'RequestPasswordReset' } as RouteLocationNamedRaw)
}

const submit = async () => {
  error.value = ''
  if (axios === null || axios === undefined) {
    throw new Error('axios is ' + axios)
  }
  try {
    let responseLogin
    if (!props.isRegister) {
      // Логика входа
      responseLogin = await axios.post(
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
    } else {
      // Логика регистрации
      const response = await axios?.post(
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
      responseLogin = await axios?.post(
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

      // Conditional Navigation after successful registration and login
      if (props.typeLogin === 'seamstresses') {
        await router.push({ name: 'PostRegistrationSeamstress' })
      } else if (props.typeLogin === 'seller') {
        await router.push({ name: 'PostRegistrationSeller' })
      } else {
        // Default to home page for clients
        await router.push('/')
      }
      return // Exit the function after navigation
    }

    // Сохраняем токен в store
    store.setJwt(responseLogin.data)

    // Получаем данные пользователя
    const responseMe = await axios?.get<UserRegistrationDto>('/api/me')
    console.log('Данные пользователя:', responseMe.data)

    // Сохраняем имя и email в store
    store.setUserName(responseMe.data.username)
    store.setUserEmail(responseMe.data.email)
    store.setUserPhone(responseMe.data.phone)

    const response = await axios?.get('/api/me')
    if (!response) {
      throw new Error('Ошибка получения данных')
    }
    store.setUserData(response.data)

    // Если пользователь админ, предзагружаем данные для админ-панели
    if (responseMe.data.role === 'ADMIN') {
    }
    await store.fetchNavigationItems()

    if (props.typeLogin === 'seamstresses') {
      if (responseMe.data.role !== 'SEAMSTRESS') {
        await router.push('/post-registration-seamstress')
        return
      }
    } else if (props.typeLogin === 'seller') {
      if (responseMe.data.role !== 'SELLER') {
        await router.push('/post-registration-seller')
        return
      }
    }
    await router.push('/')
  } catch (err) {
    if (err instanceof AxiosError && err.response) {
      const status = err.response.status
      let errorMessage = 'Ошибка при авторизации.'

      if (status === 401) {
        errorMessage = 'Неверный email или пароль.'
      } else if (status >= 500) {
        errorMessage = 'Ошибка сервера. Попробуйте позже.'
      } else {
        errorMessage = err.response.data || 'Ошибка при авторизации.'
      }

      error.value = errorMessage
      notify({ text: errorMessage, type: 'error' })
    } else {
      notify({ text: 'Ошибка сети или приложения.', type: 'error' })
    }
    console.error('Ошибка:', err)
  }
}

const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value
}

const screenWidth = ref(window.innerWidth)

watch(
  () => window.innerWidth,
  (newWidth) => {
    screenWidth.value = newWidth
  },
)
</script>

<template>
  <v-container class="login-container py-1">
    <v-row justify="center">
      <v-col cols="12" md="8">
        <v-card class="login-card">
          <v-card-title class="text-center">
            <span class="login-title">{{
              (props.isRegister ? 'Регистрация в Кабинете ' : 'Вход в Кабинет ') +
                userTypeMap[props.typeLogin as keyof typeof userTypeMap] || 'клиента'
            }}</span>
          </v-card-title>

          <v-card-text>
            <v-form @submit.prevent="submit" v-model="valid">
              <v-text-field
                v-model="email"
                :rules="[rules.email]"
                label="Email"
                variant="outlined"
                type="email"
                prepend-inner-icon="mdi:mdi-email"
                class="login-text my-4"
                autocomplete="email"
              ></v-text-field>

              <v-text-field
                v-model="password"
                :append-inner-icon="showPassword ? 'mdi:mdi-eye' : 'mdi:mdi-eye-off'"
                :type="showPassword ? 'text' : 'password'"
                :rules="[rules.password]"
                label="Пароль"
                variant="outlined"
                prepend-inner-icon="mdi:mdi-lock"
                @click:append-inner="togglePasswordVisibility"
                class="login-text"
                autocomplete="current-password"
              ></v-text-field>

              <v-text-field
                v-if="props.isRegister"
                v-model="name"
                label="Имя"
                variant="outlined"
                prepend-inner-icon="mdi:mdi-account"
                class="login-text my-4"
                autocomplete="name"
              ></v-text-field>

              <v-text-field
                v-if="props.isRegister"
                :rules="phoneRules"
                v-model="phone"
                label="Телефон"
                placeholder="+79999999999"
                variant="outlined"
                prepend-inner-icon="mdi:mdi-phone"
                class="login-text mb-4"
                autocomplete="tel"
              ></v-text-field>

              <v-row justify="space-between" class="mb-4">
                <v-col cols="auto"></v-col>
                <v-col cols="auto">
                  <v-btn
                    v-if="!props.isRegister"
                    variant="text"
                    class="forgot-password-link"
                    @click="goToForgotPassword"
                  >
                    Забыли пароль?
                  </v-btn>
                </v-col>
              </v-row>
              <v-alert v-if="error" type="error" class="py-2 my-2">{{ error }}</v-alert>
              <v-btn
                :disabled="!valid"
                type="submit"
                block
                color="#3a7817"
                size="large"
                class="register-btn"
              >
                {{ props.isRegister ? 'Зарегистрироваться' : 'Войти' }}
              </v-btn>
            </v-form>
          </v-card-text>

          <v-card-actions class="justify-center">
            <span class="register-text">
              {{ props.isRegister ? 'Уже есть аккаунт?' : 'Нет аккаунта?' }}
            </span>
            <v-btn
              variant="text"
              :to="{
                name: props.isRegister ? 'login-' + props.typeLogin : 'register-' + props.typeLogin,
              }"
              class="register-link"
            >
              <u>{{ props.isRegister ? 'Войти' : 'Зарегистрируйтесь' }}</u>
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>
.login-container {
  display: flex;
  align-items: start;
  justify-content: center;
  background-color: #f5f5f5;
}

.login-card {
  padding: 24px;
  border-radius: 16px;
  box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.1);
  max-width: 100vw;
}

.forgot-password-link {
  text-transform: none !important;
  color: var(--Text_Color, #00312d);
  text-align: center;
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.21px;
}

.register-text {
  text-transform: none !important;
  color: var(--Text_Color, #00312d);
  text-align: center;
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.21px;
}

.register-link {
  text-transform: none !important;
  color: var(--Text_Color, #00312d);
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.21px;
  text-decoration-line: underline;
  text-decoration-style: solid;
  text-decoration-skip-ink: none;
  text-decoration-thickness: auto;
  text-underline-offset: auto;
  text-underline-position: from-font;
}

.register-btn {
  text-transform: none !important;
  display: flex;
  padding: 10px 24px;
  justify-content: center;
  align-items: center;
  gap: 10px;
  border-radius: 16px;
  background: var(--Button_Color, #3a7817);
}

.login-title {
  color: var(--Text_color, #282828);
  text-align: center;
  font-family: Poppins;
  font-size: 32px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  overflow-wrap: break-word; /* разрешает перенос слов */
  word-wrap: break-word;
  white-space: normal;
}

.login-text {
  color: var(--Secondary, #9ba5b7);
  text-align: center;
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.21px;
}
</style>
