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
                <span class="post-reg-text">Шаг 4</span>
              </v-col>
            </v-row>
          </v-card-title>
          <v-card-text>
            <v-form ref="form" v-model="valid">
              <v-row>
                <v-col cols="12">
                  <span class="post-reg-text">Оборудование</span>
                </v-col>
                <v-col cols="12">
                  <v-text-field
                    v-model="formData.sewingMachineType"
                    :rules="[rules.required]"
                    label="Тип швейной машины"
                    variant="outlined"
                    class="post-reg-text-field"
                  ></v-text-field>
                </v-col>
                <v-col cols="12">
                  <v-text-field
                    v-model="formData.overlockPresence"
                    :rules="[rules.required]"
                    label="Наличие оверлока"
                    variant="outlined"
                    class="post-reg-text-field"
                    placeholder="Например: есть"
                  ></v-text-field>
                </v-col>
                <v-col cols="12">
                  <v-text-field
                    v-model="formData.otherEquipment"
                    label="Другое оборудование"
                    variant="outlined"
                    class="post-reg-text-field"
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-row>
                <v-col cols="12">
                  <span class="post-reg-text">Предпочтения</span>
                </v-col>
                <v-col cols="12">
                  <v-text-field
                    v-model="formData.favoriteStyles"
                    :rules="[rules.required]"
                    label="Какие стили вам нравятся"
                    variant="outlined"
                    class="post-reg-text-field"
                    placeholder="Например: Классика, спорт, casual"
                  ></v-text-field>
                </v-col>
                <v-col cols="12">
                  <v-text-field
                    v-model="formData.productTypes"
                    :rules="[rules.required]"
                    label="Типы изделий"
                    variant="outlined"
                    class="post-reg-text-field"
                    placeholder="Например: Платья, костюмы, сумки"
                  ></v-text-field>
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

const formData = reactive({
  sewingMachineType: '',
  overlockPresence: '',
  otherEquipment: '',
  favoriteStyles: '',
  productTypes: '',
})

const rules = {
  required: (value: string) => !!value || 'Обязательное поле.',
}

const submit = async () => {
  if (form.value?.validate()) {
    try {
      await axios?.put('/api/me/profile/step4', formData)
      await router.push('/post-registration-seamstress-step-5')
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
  }
}

const goBack = () => {
  router.push('/post-registration-seamstress-step-3')
}

onMounted(async () => {
  try {
    const response = await axios?.get('/api/me')
    if (!response) {
      throw new Error('Ошибка получения данных')
    }
    store.setUserData(response.data)
    const user = response.data
    Object.assign(formData, {
      sewingMachineType: user.sewingMachineType || '',
      overlockPresence: user.overlockPresence || '',
      otherEquipment: user.otherEquipment || '',
      favoriteStyles: user.favoriteStyles || '',
      productTypes: user.productTypes || '',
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
  border: 1px solid #3a7817;
}

.post-reg-btn:disabled {
  border: 1px solid #ccc;
  background: #ccc;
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
