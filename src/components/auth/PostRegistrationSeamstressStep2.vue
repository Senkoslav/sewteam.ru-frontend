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
                <span class="post-reg-text">Шаг 2</span>
              </v-col>
            </v-row>
          </v-card-title>
          <v-card-text>
            <v-form ref="form" v-model="valid">
              <v-row>
                <v-col cols="12">
                  <span class="post-reg-text">Образование</span>
                </v-col>
                <v-col cols="12">
                  <v-text-field
                    v-model="formData.institution"
                    :rules="[rules.required]"
                    label="Учебное заведение"
                    variant="outlined"
                    class="post-reg-text-field"
                  ></v-text-field>
                </v-col>
                <v-col cols="12">
                  <v-text-field
                    v-model="formData.specialization"
                    :rules="[rules.required]"
                    label="Специальность"
                    variant="outlined"
                    class="post-reg-text-field"
                    placeholder="Например: портной"
                  ></v-text-field>
                </v-col>
                <v-col cols="12">
                  <v-text-field
                    v-model="formData.graduationYear"
                    :rules="[rules.required, rules.year]"
                    label="Год окончания"
                    variant="outlined"
                    class="post-reg-text-field"
                    type="number"
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-row>
                <v-col cols="12">
                  <span class="post-reg-text">Навыки</span>
                </v-col>
                <v-col cols="12">
                  <v-textarea
                    v-model="formData.mainSkills"
                    :rules="[rules.required]"
                    label="Основные навыки"
                    variant="outlined"
                    class="post-reg-text-field"
                    placeholder="Основные навыки (например, шитье, кройка, вышивка и т.д.)"
                  ></v-textarea>
                </v-col>
                <v-col cols="12">
                  <v-textarea
                    v-model="formData.additionalSkills"
                    label="Дополнительные навыки"
                    variant="outlined"
                    class="post-reg-text-field"
                    placeholder="Дополнительные навыки (например, работа с кожей, бисером и т.д.)"
                  ></v-textarea>
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
          <v-card-actions>
            <v-btn class="post-reg-btn" variant="tonal" color="primary" @click="goBack">
              <span class="post-reg-btn-text">Назад</span>
            </v-btn>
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
  </v-container>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import type { VForm } from 'vuetify/components'
import { inject } from 'vue'
import type { AxiosInstance } from 'axios'
import { AxiosError } from 'axios'
import { notify } from '@kyvg/vue3-notification'
import { useStore } from '@/stores/store'

const store = useStore()

const axios = inject<AxiosInstance>('axios')
const router = useRouter()
const form = ref<VForm | null>(null)
const valid = ref(false)

const formData = reactive({
  institution: '',
  specialization: '',
  graduationYear: '',
  mainSkills: '',
  additionalSkills: '',
})

const rules = {
  required: (value: string) => !!value || 'Обязательное поле.',
  year: (value: string) => {
    const pattern = /^\d{4}$/
    return pattern.test(value) || 'Неверный формат года. Пример: 2023'
  },
}

const submit = async () => {
  if (form.value?.validate()) {
    console.log('Form submitted:', formData)
    saveChanges()
    await router.push('/post-registration-seamstress-step-3')
  }
}

const saveChanges = async () => {
  try {
    await axios?.put('/api/me/profile/step2', formData)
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

const goBack = async () => {
  await router.push('/post-registration-seamstress')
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
      institution: response.data.institution,
      specialization: response.data.specialization,
      graduationYear: response.data.graduationYear,
      mainSkills: response.data.mainSkills,
      additionalSkills: response.data.additionalSkills,
    })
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
