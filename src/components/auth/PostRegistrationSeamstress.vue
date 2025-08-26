<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" md="8">
        <v-card elevation="0">
          <v-card-title>
            <v-row align="center">
              <v-col cols="10">
                <span class="post-reg-text">Регистрация швеи</span>
              </v-col>
              <v-col cols="2">
                <span class="post-reg-text">Шаг 1</span>
              </v-col>
            </v-row>
          </v-card-title>
          <v-card-text>
            <v-form ref="form" v-model="valid">
              <v-row>
                <v-col cols="12">
                  <span class="post-reg-text">Личные данные</span>
                </v-col>
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="formData.lastName"
                    :rules="[rules.required, rules.name]"
                    label="Фамилия"
                    variant="outlined"
                    class="post-reg-text-field"
                  ></v-text-field>
                </v-col>
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="formData.firstName"
                    :rules="[rules.required, rules.name]"
                    label="Имя"
                    variant="outlined"
                    class="post-reg-text-field"
                  ></v-text-field>
                </v-col>
                <v-col cols="12">
                  <v-text-field
                    v-model="formData.middleName"
                    label="Отчество"
                    variant="outlined"
                    class="post-reg-text-field"
                  ></v-text-field>
                </v-col>
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="formData.phone"
                    :rules="[rules.required, rules.phone]"
                    label="Номер телефона"
                    variant="outlined"
                    placeholder="+79999999999"
                    class="post-reg-text-field"
                  ></v-text-field>
                </v-col>
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="formData.address"
                    label="Адрес проживания"
                    variant="outlined"
                    placeholder="г. Москва, ул. Донская, д .8"
                    class="post-reg-text-field"
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-row>
                <v-col cols="12">
                  <span class="post-reg-text">Доступность</span>
                </v-col>
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="formData.workSchedule"
                    label="График работы"
                    variant="outlined"
                    placeholder="Фриланс"
                    class="post-reg-text-field"
                  ></v-text-field>
                </v-col>
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="formData.availableHours"
                    label="Доступные дни и часы для работы"
                    variant="outlined"
                    placeholder="Понедельник - вторник, с 10 до 15"
                    class="post-reg-text-field"
                  ></v-text-field>
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn
              class="post-reg-btn"
              variant="tonal"
              color="primary"
              :disabled="!valid"
              @click="submit"
            >
              <span class="post-reg-btn-text">Далее</span>
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
    <v-dialog v-model="showReRegistrationDialog" max-width="500">
      <v-card>
        <v-card-title class="text-h5">Подтверждение перерегистрации</v-card-title>
        <v-card-text>
          Вы уже зарегистрированы как Поставщик. Вы действительно хотите перерегистрироваться как
          Швея?
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="blue-darken-1" variant="text" @click="cancelReRegistration"> Отмена </v-btn>
          <v-btn color="blue-darken-1" variant="text" @click="confirmReRegistration">
            Подтвердить
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, inject } from 'vue'
import { useRouter } from 'vue-router'
import type { VForm } from 'vuetify/components'
import type { AxiosInstance } from 'axios'
import { AxiosError } from 'axios'
import { notify } from '@kyvg/vue3-notification'
import { useStore } from '@/stores/store'

const store = useStore()

const axios = inject<AxiosInstance>('axios')
const router = useRouter()
const form = ref<VForm | null>(null)
const valid = ref(false)
const showReRegistrationDialog = ref(false)
const isReRegistering = ref(false)

// Reactive object for form data
const formData = reactive({
  lastName: '',
  firstName: '',
  middleName: '',
  phone: '',
  address: '',
  workSchedule: '',
  availableHours: '',
})

// Validation rules
const rules = {
  required: (value: string) => !!value || 'Обязательное поле.',
  name: (value: string) => value.length >= 2 || 'Имя должно быть не менее 2 символов.',
  phone: (value: string) => {
    const pattern = /^\+7\d{10}$/
    return pattern.test(value) || 'Неверный формат номера телефона. Пример: +79999999999'
  },
}

// Form submission handler
const submit = async () => {
  if (form.value?.validate()) {
    saveChanges()
    console.log('Form submitted:', formData)
    await router.push('/post-registration-seamstress-step-2')
  }
}

const saveChanges = async () => {
  try {
    await axios?.put('/api/me/profile', formData)
    notify({ text: 'Данные успешно сохранены!', type: 'success' })
  } catch (err) {
    if (axios && err instanceof AxiosError && err.response) {
      const errorMessage = err.response.data || 'Ошибка при сохранении данных.'
      notify({ text: errorMessage, type: 'error' })
    } else {
      notify({ text: 'Ошибка сети или приложения.', type: 'error' })
    }
    console.error('Ошибка сохранения данных:', err)
  }
}

// Initialize form data on component mount
onMounted(async () => {
  try {
    const response = await axios?.get('/api/me')
    if (!response) {
      throw new Error('Ошибка получения данных')
    }
    store.setUserData(response.data)
    Object.assign(formData, {
      lastName: response.data.lastName,
      firstName: response.data.firstName,
      middleName: response.data.middleName,
      phone: response.data.phone,
      address: response.data.address,
      workSchedule: response.data.workSchedule,
      availableHours: response.data.availableHours,
    })
    if (response.data.role === 'SELLER') {
      showReRegistrationDialog.value = true
      isReRegistering.value = true
      return
    }
  } catch (err) {
    if (axios && err instanceof AxiosError && err.response) {
      console.log(err.status)
      if (err.status === 401) {
        router.push('/login-seamstresses')
        return
      } else {
        const errorMessage = err.response.data || 'Ошибка при загрузке данных.'
        notify({ text: errorMessage, type: 'error' })
      }
    } else {
      notify({ text: 'Ошибка сети или приложения.', type: 'error' })
    }
    console.error('Ошибка загрузки данных:', err)
  }
})

const confirmReRegistration = () => {
  console.log('User confirmed re-registration as a seamstress')
  showReRegistrationDialog.value = false
  isReRegistering.value = false
  // Add logic for re-registration here
}

const cancelReRegistration = () => {
  console.log('User canceled re-registration as a seamstress')
  showReRegistrationDialog.value = false
  isReRegistering.value = false
  router.push('/')
}
</script>

<style scoped>
.post-reg-text {
  color: #000;
  font-family: Poppins;
  font-size: 32px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.post-reg-text-field {
  color: var(--Text_Color, #00312d);
  text-align: center;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.21px;
}

.post-reg-btn {
  display: flex;
  padding: 10px 24px;
  justify-content: center;
  align-items: center;
  gap: 10px;
  align-self: stretch;
  border-radius: 16px;
  background: var(--Button_Color, #3a7817);
}

.post-reg-btn-text {
  color: var(--Tetriary, #eafde7);
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 0.24px;
}
</style>
