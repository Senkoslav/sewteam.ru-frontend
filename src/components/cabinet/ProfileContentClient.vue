<template>
  <v-container fluid>
    <div class="profile-title">Профиль</div>
    <v-form ref="form" v-model="valid" @submit.prevent="saveChanges">
      <v-card class="profile-card mt-3 pa-4" elevation="0">
        <v-card-text>
          <v-row wrap>
            <v-col cols="12" md="8">
              <v-row wrap>
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="formData.lastName"
                    :rules="nameRules"
                    label="Фамилия"
                    placeholder="Введите фамилию"
                    variant="outlined"
                    required
                    class="profile-edit-field"
                    dense
                  ></v-text-field>
                </v-col>
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="formData.firstName"
                    :rules="nameRules"
                    label="Имя"
                    placeholder="Введите имя"
                    variant="outlined"
                    required
                    class="profile-edit-field"
                    dense
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-row wrap>
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="formData.middleName"
                    label="Отчество"
                    placeholder="Введите отчество"
                    variant="outlined"
                    class="profile-edit-field"
                    dense
                  ></v-text-field>
                </v-col>
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="formData.phone"
                    :rules="phoneRules"
                    label="Номер телефона"
                    placeholder="+79999999999"
                    variant="outlined"
                    required
                    class="profile-edit-field"
                    dense
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-row wrap>
                <v-col cols="12">
                  <v-text-field
                    v-model="formData.address"
                    label="Адрес проживания"
                    placeholder="г.Москва, ул.Донская, 8"
                    variant="outlined"
                    class="profile-edit-field"
                    dense
                  ></v-text-field>
                </v-col>
              </v-row>
            </v-col>
            <v-col cols="12" md="4">
              <v-row>
                <v-col cols="12" class="d-flex justify-center align-center">
                  <v-avatar size="200" rounded="xl">
                    <v-progress-circular
                      v-if="photo.loading"
                      indeterminate
                      color="primary"
                      class="photo-loading"
                    ></v-progress-circular>
                    <v-img
                      v-else-if="photo.base64Image"
                      :src="photo.base64Image"
                      alt="Фото профиля"
                      cover
                    ></v-img>
                    <v-img v-else :src="defaultImageUrl" alt="Фото профиля" cover></v-img>
                  </v-avatar>
                </v-col>
              </v-row>
              <v-row>
                <v-col cols="12" class="d-flex justify-center align-center">
                  <input
                    type="file"
                    ref="fileInput"
                    style="display: none"
                    accept="image/*"
                    @change="onFileChange"
                  />
                  <v-btn variant="text" @click="changeFoto">
                    <span class="change-foto">Заменить фото</span>
                  </v-btn>
                </v-col>
              </v-row>
            </v-col>
          </v-row>
        </v-card-text>
      </v-card>
      <v-btn color="primary" class="save-button my-4" type="submit" :disabled="!valid">
        Сохранить изменения
      </v-btn>
    </v-form>
  </v-container>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, inject } from 'vue'
import type { VForm } from 'vuetify/components'
import type { AxiosInstance } from 'axios'
import { AxiosError } from 'axios'
import { notify } from '@kyvg/vue3-notification'
import { useStore } from '@/stores/store'
import type { Photo } from '@/types/photo'

const store = useStore()

const axios = inject<AxiosInstance>('axios')

const form = ref<VForm | null>(null)
const valid = ref(false)
const fileInput = ref<HTMLInputElement | null>(null)
const defaultImageUrl = ref('')
const maxFileSize = 2 * 1024 * 1024 // 2MB

const photo = reactive<Photo>({
  id: undefined,
  base64Image: undefined,
  file: undefined,
  loading: false,
  error: undefined,
  photoType: 'avatar',
})

const formData = reactive({
  lastName: '',
  firstName: '',
  middleName: '',
  phone: '',
  address: '',
})

const nameRules = [
  (value: string) => {
    if (value?.length >= 2) return true
    return 'Имя должно быть не менее 2 символов.'
  },
]

const phoneRules = [
  (value: string) => {
    if (value?.length === 12) return true
    return 'Неверный формат номера телефона.'
  },
  (value: string) => {
    if (/^\+7\d{10}$/.test(value)) return true
    return 'Неверный формат номера телефона. Пример: +79999999999'
  },
]

const changeFoto = () => {
  if (fileInput.value) {
    fileInput.value.click()
  }
}

const onFileChange = async (event: Event) => {
  await handleFileChange(event, photo)
}

const handleFileChange = async (event: Event, photo: Photo) => {
  const target = event.target as HTMLInputElement
  const files = target.files
  if (files && files.length > 0) {
    const file = files[0]
    photo.error = ''
    // File size validation
    if (file.size > maxFileSize) {
      photo.error = 'Файл слишком большой. Максимальный размер 2МБ.'
      return
    }
    // File type validation
    if (!file.type.startsWith('image/')) {
      photo.error = 'Неверный тип файла. Допустимы только изображения.'
      return
    }
    photo.loading = true
    try {
      const formData = new FormData()
      formData.append('photo', file)
      const photoType = photo.photoType
      let response
      if (photo.id) {
        response = await axios?.put(`/api/photos/${photo.id}?photoType=${photoType}`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        })
      } else {
        response = await axios?.post(`/api/photos?photoType=${photoType}`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        })
      }
      photo.id = response?.data
      photo.file = undefined
      const responsePhoto = await axios?.get(`/api/photos/${photo.id}`, {
        responseType: 'arraybuffer',
      })
      const base64 = btoa(
        new Uint8Array(responsePhoto?.data).reduce(
          (data, byte) => data + String.fromCharCode(byte),
          '',
        ),
      )
      photo.base64Image = `data:${responsePhoto?.headers['content-type']};base64,${base64}`
      notify({ text: 'Фото успешно сохранено!', type: 'success' }) // Success notification
    } catch (error) {
      photo.error = 'Ошибка при загрузке файла.'
    } finally {
      photo.loading = false
    }
  }
}

const saveChanges = async () => {
  if (form.value?.validate()) {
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
}

const loadPhoto = async () => {
  try {
    const response = await axios?.get('/api/photos/my')
    if (!response) {
      throw new Error('Ошибка получения данных')
    }
    const photos = response.data
    for (let i = 0; i < photos.length; i++) {
      const photoData = photos[i]
      if (photoData.photoType === 'avatar') {
        const responsePhoto = await axios?.get(`/api/photos/${photoData.id}`, {
          responseType: 'arraybuffer',
        })
        const base64 = btoa(
          new Uint8Array(responsePhoto?.data).reduce(
            (data, byte) => data + String.fromCharCode(byte),
            '',
          ),
        )
        const base64Image = `data:${responsePhoto?.headers['content-type']};base64,${base64}`
        photo.base64Image = base64Image
        photo.id = photoData.id
      }
    }
  } catch (err) {
    if (axios && err instanceof AxiosError && err.response) {
      const errorMessage = err.response.data || 'Ошибка при загрузке данных.'
      notify({ text: errorMessage, type: 'error' })
    } else {
      notify({ text: 'Ошибка сети или приложения.', type: 'error' })
    }
    console.error('Ошибка загрузки данных:', err)
  }
}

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
    })
  } catch (err) {
    if (axios && err instanceof AxiosError && err.response) {
      const errorMessage = err.response.data || 'Ошибка при загрузке данных.'
      notify({ text: errorMessage, type: 'error' })
    } else {
      notify({ text: 'Ошибка сети или приложения.', type: 'error' })
    }
    console.error('Ошибка загрузки данных:', err)
  }
  loadPhoto()
})
</script>

<style scoped>
.profile-card {
  display: flex;
  border-radius: 32px;
  background: #fff;
}

.profile-title {
  color: var(--Text_Color, #00312d);
  font-size: 28px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.42px;
}

.save-button {
  display: flex;
  padding: 10px 24px;
  justify-content: center;
  align-items: center;
  gap: 10px;
  align-self: stretch;
  border-radius: 16px;
  background: var(--Button_Color, #3a7817);
}

.profile-edit-field {
  min-width: 120px;
  width: 100%;
  color: var(--Text_Color, #00312d);
  text-align: center;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.21px;
}

.change-foto {
  color: #000;
  text-align: center;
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

.photo-loading {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
</style>
