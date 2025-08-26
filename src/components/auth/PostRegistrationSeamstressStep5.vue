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
                <span class="post-reg-text">Шаг 5</span>
              </v-col>
            </v-row>
          </v-card-title>
          <v-card-text>
            <v-form ref="form" v-model="valid">
              <v-row>
                <v-col cols="12">
                  <span class="post-reg-text">Материалы</span>
                </v-col>
                <v-col cols="12">
                  <v-text-field
                    v-model="formData.availableMaterials"
                    :rules="[rules.required]"
                    label="Доступные материалы"
                    variant="outlined"
                    class="post-reg-text-field"
                    placeholder="Ткани, нитки, фурнитура"
                  ></v-text-field>
                </v-col>
                <v-col cols="12">
                  <v-text-field
                    v-model="formData.materialsComments"
                    label="Дополнительные комментарии"
                    variant="outlined"
                    class="post-reg-text-field"
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-row>
                <v-col cols="12">
                  <span class="post-reg-text">Дополнительно</span>
                </v-col>
                <v-col cols="12">
                  <v-text-field
                    v-model="formData.recommendations"
                    label="Рекомендации"
                    variant="outlined"
                    class="post-reg-text-field"
                    placeholder="Анастасия - 899911133322"
                  ></v-text-field>
                </v-col>
                <v-col cols="12">
                  <v-text-field
                    v-model="formData.additionalComments"
                    label="Дополнительные комментарии"
                    variant="outlined"
                    class="post-reg-text-field"
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-row>
                <v-col cols="12">
                  <v-checkbox
                    v-model="formData.privacyPolicyAccepted"
                    :rules="[
                      (value) =>
                        !!value || 'Необходимо согласие с правилами обработки персональных данных',
                    ]"
                    class="post-reg-checkbox"
                    color="primary"
                    label="Я согласен(а) на обработку моих персональных данных в соответствии с политикой конфиденциальности сайта."
                  ></v-checkbox>
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
          <v-card-actions>
            <v-btn class="post-reg-btn" @click="goBack">
              <span class="post-reg-btn-text">Назад</span>
            </v-btn>
            <v-spacer></v-spacer>
            <v-btn class="post-reg-btn" @click="submit" :disabled="!valid">
              <span class="post-reg-btn-text">Зарегистрироваться</span>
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
  availableMaterials: '',
  materialsComments: '',
  recommendations: '',
  additionalComments: '',
  privacyPolicyAccepted: false,
})

const rules = {
  required: (value: string) => !!value || 'Обязательное поле.',
  accepted: (value: boolean) => value || 'Необходимо согласиться с политикой конфиденциальности.',
}

const submit = async () => {
  if (form.value?.validate()) {
    try {
      await axios?.put('/api/me/profile/step5', formData)
      await router.push('/')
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
  router.push('/post-registration-seamstress-step-4')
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
      availableMaterials: user.availableMaterials || '',
      materialsComments: user.materialsComments || '',
      recommendations: user.recommendations || '',
      additionalComments: user.additionalComments || '',
      privacyPolicyAccepted: user.privacyPolicyAccepted || false,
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

.post-reg-checkbox {
  color: var(--Text_Color, #00312d);
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}
</style>
