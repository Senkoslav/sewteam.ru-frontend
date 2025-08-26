<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" md="8">
        <v-card elevation="0">
          <v-card-title>
            <v-row align="center">
              <v-col cols="10">
                <span class="post-reg-text">Регистрация поставщика</span>
              </v-col>
              <v-col cols="2">
                <span class="post-reg-text">Шаг 3</span>
              </v-col>
            </v-row>
          </v-card-title>
          <v-card-text>
            <v-form ref="form" v-model="valid">
              <v-row>
                <v-col cols="12">
                  <span class="post-reg-text">Информация о поставщике</span>
                </v-col>
                <v-col cols="12">
                  <v-select
                    v-model="formData.profile"
                    :items="profileOptions"
                    label="Профиль"
                    variant="outlined"
                    class="post-reg-text-field"
                  ></v-select>
                </v-col>
                <v-col cols="12">
                  <v-text-field
                    v-model="formData.otherProfile"
                    label="Другое"
                    placeholder="Укажите, если нет вашего профиля"
                    variant="outlined"
                    class="post-reg-text-field"
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-row>
                <v-col cols="12">
                  <span class="post-reg-text">Условия сотрудничества</span>
                </v-col>
                <v-col cols="12">
                  <v-checkbox
                    v-model="formData.termsAccepted"
                    :rules="[rules.accepted]"
                    class="post-reg-checkbox"
                    color="primary"
                  >
                    <template v-slot:label>
                      <div>
                        Вы соглашаетесь с условиями работы на платформе, включая правила
                        обработки заказов, комиссию платформы, правила доставки и
                        ответственность за качество материалов:
                        <a
                          href="/terms-and-conditions"
                          target="_blank"
                          class="terms-link"
                        >
                          Полные условия работы
                        </a>
                      </div>
                    </template>
                  </v-checkbox>
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
          <v-card-actions>
            <v-btn class="post-reg-btn" @click="back">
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
import { ref, reactive, inject, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import type { VForm } from 'vuetify/components';
import type { AxiosInstance } from 'axios';
import { AxiosError } from 'axios';
import { notify } from '@kyvg/vue3-notification';
import { useStore } from '@/stores/store'

const store = useStore()

const axios = inject<AxiosInstance>('axios');
const router = useRouter();
const form = ref<VForm | null>(null);
const valid = ref(false);

const formData = reactive({
  profile: null,
  otherProfile: '',
  termsAccepted: false,
});

const profileOptions = ref(['Ткани', 'Нитки', 'Фурнитура', 'Кожа', 'Мех', 'Другое']);

const rules = {
  accepted: (value: boolean) =>
    value || 'Необходимо согласиться с условиями сотрудничества.',
};

const submit = async () => {
  if (form.value?.validate()) {
    try {
      await axios?.put('/api/me/profile/step03', formData);
      await router.push('/');
    } catch (err) {
      if (axios && err instanceof AxiosError && err.response) {
        console.log(err.status);
        if (err.status === 401) {
          router.push('/login-sellers');
          return;
        } else {
          const errorMessage = err.response.data || 'Ошибка при загрузке данных.';
          notify({ text: errorMessage, type: 'error' });
        }
      } else {
        notify({ text: 'Ошибка сети или приложения.', type: 'error' });
      }
      console.error('Ошибка загрузки данных:', err);
    }
  }
};

const back = () => {
  router.push('/post-registration-seller-step-2');
};

onMounted(async () => {
  try {
    const response = await axios?.get('/api/me');
    if (!response) {
      throw new Error('Ошибка получения данных');
    }
    store.setUserData(response.data)
    const user = response.data;
    Object.assign(formData, {
      profile: user.profile || null,
      otherProfile: user.otherProfile || '',
      termsAccepted: user.termsAccepted || false,
    });
  } catch (err) {
    if (axios && err instanceof AxiosError && err.response) {
      console.log(err.status);
      if (err.status === 401) {
        router.push('/login-sellers');
        return;
      } else {
        const errorMessage = err.response.data || 'Ошибка при загрузке данных.';
        notify({ text: errorMessage, type: 'error' });
      }
    } else {
      notify({ text: 'Ошибка сети или приложения.', type: 'error' });
    }
    console.error('Ошибка загрузки данных:', err);
  }
});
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

.terms-link {
  color: blue;
  text-decoration: underline;
  cursor: pointer;
}
</style>
