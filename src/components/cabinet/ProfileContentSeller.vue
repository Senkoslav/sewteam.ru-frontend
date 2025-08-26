<template>
  <v-container fluid>
    <div class="profile-title">Профиль</div>
    <v-form ref="form" v-model="valid" @submit.prevent="saveChanges">
      <div>
        <v-row>
          <v-col cols="12" md="8">
            <v-row justify="center">
              <v-col cols="12">
                <v-card class="profile-card px-3 py-1 my-4" elevation="0">
                  <v-card-text>
                    <v-row>
                      <v-col cols="12">
                        <span class="post-reg-text">Контактная информация</span>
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
                          v-model="formData.email"
                          :rules="[rules.required, rules.email]"
                          label="Email"
                          variant="outlined"
                          readonly
                          placeholder="info@domain.ru"
                          class="post-reg-text-field"
                        ></v-text-field>
                      </v-col>
                      <v-col cols="12">
                        <v-text-field
                          v-model="formData.address"
                          label="Фактический адрес"
                          variant="outlined"
                          placeholder="г. Москва"
                          class="post-reg-text-field"
                        ></v-text-field>
                      </v-col>
                    </v-row>
                  </v-card-text>
                </v-card>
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
                  @change="onFileChangeAvatar"
                />
                <v-btn variant="text" @click="changeFotoAvatar">
                  <span class="change-foto">Заменить фото</span>
                </v-btn>
              </v-col>
            </v-row>
          </v-col>
        </v-row>

        <v-row>
          <v-col cols="12" md="6">
            <v-row justify="center">
              <v-col cols="12">
                <v-card class="profile-card px-3 py-1 my-4" elevation="0">
                  <v-card-text>
                    <v-row>
                      <v-col cols="12">
                        <span class="post-reg-text">Специализация</span>
                      </v-col>
                      <v-col cols="12">
                        <v-radio-group v-model="formData.specializationSeller" inline>
                          <v-radio
                            label="Самозанятый"
                            value="self-employed"
                            class="post-reg-text-field"
                          ></v-radio>
                          <v-radio
                            label="Юридическое лицо"
                            value="legal-entity"
                            class="post-reg-text-field"
                          ></v-radio>
                          <v-radio
                            label="Индивидуальный предприниматель"
                            value="individual-entrepreneur"
                            class="post-reg-text-field"
                          ></v-radio>
                        </v-radio-group>
                      </v-col>
                      <v-col cols="12">
                        <v-text-field
                          v-model="formData.organizationName"
                          label="Наименование организации"
                          placeholder="ООО “Компания”"
                          variant="outlined"
                          class="post-reg-text-field"
                        ></v-text-field>
                      </v-col>
                      <v-col cols="12">
                        <v-text-field
                          v-model="formData.inn"
                          label="ИНН"
                          placeholder="774545647"
                          variant="outlined"
                          class="post-reg-text-field"
                        ></v-text-field>
                      </v-col>
                      <v-col cols="12" v-if="showOgrn">
                        <v-text-field
                          v-model="formData.ogrn"
                          :label="ogrnLabel"
                          placeholder="774545647"
                          variant="outlined"
                          class="post-reg-text-field"
                        ></v-text-field>
                      </v-col>
                    </v-row>
                  </v-card-text>
                </v-card>
              </v-col>
            </v-row>
          </v-col>
          <v-col cols="12" md="6">
            <v-row justify="center">
              <v-col cols="12">
                <v-card class="profile-card px-3 py-1 my-4" elevation="0">
                  <v-card-text>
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
                  </v-card-text>
                </v-card>
              </v-col>
            </v-row>
          </v-col>
        </v-row>

        <v-row justify="center">
          <v-col cols="12">
            <v-card class="profile-card px-3 py-1 my-4" elevation="0">
              <v-card-text>
                <v-row>
                  <v-col cols="12">
                    <span class="post-reg-text">Подтверждающие документы</span>
                  </v-col>
                  <v-col cols="12">
                    <v-btn
                      class="post-reg-btn"
                      @click="addPhoto"
                      :disabled="formData.photos.length >= maxPhotos"
                    >
                      <v-icon start>mdi:mdi-plus</v-icon>
                      <span class="post-reg-btn-text">Добавить фото</span>
                    </v-btn>
                  </v-col>
                  <v-col cols="12">
                    <v-row>
                      <v-col
                        v-for="(photo, index) in formData.photos"
                        :key="index"
                        cols="12"
                        md="3"
                      >
                        <v-card class="photo-card" elevation="0">
                          <v-progress-circular
                            v-if="photo.loading"
                            indeterminate
                            color="primary"
                            class="photo-loading"
                          ></v-progress-circular>
                          <v-img
                            v-else-if="photo.base64Image"
                            :src="photo.base64Image"
                            class="photo-preview"
                            cover
                          >
                            <v-btn
                              icon="mdi:mdi-delete"
                              class="photo-delete-btn"
                              @click="deletePhoto(index)"
                            ></v-btn>
                          </v-img>
                          <v-file-input
                            v-else
                            accept="image/*"
                            class="photo-input"
                            @change="onFileChange($event, index)"
                            density="compact"
                            show-size
                            prepend-icon=""
                            :error-messages="photo.error"
                            label="Выберите фото"
                          ></v-file-input>
                        </v-card>
                      </v-col>
                    </v-row>
                  </v-col>
                </v-row>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </div>
      <v-card elevation="0">
        <v-card-actions>
          <v-btn color="primary" type="submit" :disabled="!valid" class="save-button">
            <span class="btn-text">Сохранить изменения</span>
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-form>
  </v-container>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, inject, computed } from 'vue'
import { useRouter } from 'vue-router'
import type { VForm } from 'vuetify/components'
import type { AxiosInstance } from 'axios'
import { AxiosError } from 'axios'
import { notify } from '@kyvg/vue3-notification'
import { useStore } from '@/stores/store'
import type { Photo } from '@/types/photo'

const store = useStore()

const fileInput = ref<HTMLInputElement | null>(null)
const defaultImageUrl = ref('')
const maxPhotos = 4
const maxFileSize = 2 * 1024 * 1024 // 2MB

const photo = reactive<Photo>({
  id: undefined,
  base64Image: undefined,
  file: undefined,
  loading: false,
  error: undefined,
  photoType: 'avatar',
})

const axios = inject<AxiosInstance>('axios')
const router = useRouter()
const form = ref<VForm | null>(null)
const valid = ref(false)

const profileOptions = ref(['Ткани', 'Нитки', 'Фурнитура', 'Кожа', 'Мех', 'Другое'])

const formData = reactive({
  phone: '',
  email: '',
  address: '',

  specializationSeller: '',
  organizationName: '',
  inn: '',
  ogrn: '',
  photos: [] as Photo[],

  profile: null,
  otherProfile: '',
})

const rules = {
  required: (value: string) => !!value || 'Обязательное поле.',
  email: (value: string) => {
    const pattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/
    return pattern.test(value) || 'Неверный формат email.'
  },
  phone: (value: string) => {
    const pattern = /^\+7\d{10}$/
    return pattern.test(value) || 'Неверный формат номера телефона. Пример: +79999999999'
  },
}
const submit = async () => {
  if (form.value?.validate()) {
    saveChanges()
    console.log('Form submitted:', formData)
  }
}

const saveChanges = async () => {
  try {
    await axios?.put('/api/me/profile/seller', formData)
    notify({ text: 'Данные успешно сохранены!', type: 'success' })
  } catch (err) {
    if (axios && err instanceof AxiosError && err.response) {
      console.log(err.status)
      if (err.status === 401) {
        router.push('/login-seller')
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

const showOgrn = computed(() => {
  return formData.specializationSeller !== 'self-employed'
})

const ogrnLabel = computed(() => {
  if (formData.specializationSeller === 'individual-entrepreneur') {
    return 'ОГРНИП'
  } else if (formData.specializationSeller === 'legal-entity') {
    return 'ОГРН'
  }
  return 'ОГРН/ОГРНИП' // Default label if none of the above
})

const addPhoto = () => {
  if (formData.photos.length < maxPhotos) {
    formData.photos.push({ loading: false, error: '', photoType: 'document' })
  }
}

const deletePhoto = async (index: number) => {
  const photo = formData.photos[index]
  if (photo.id) {
    try {
      await axios?.delete(`/api/photos/${photo.id}`)
      formData.photos.splice(index, 1)
    } catch (error) {
      console.error('Error deleting photo:', error)
    }
  } else {
    formData.photos.splice(index, 1)
  }
}

const onFileChange = async (event: Event, index: number) => {
  await handleFileChange(event, index, formData.photos)
}

const changeFotoAvatar = () => {
  if (fileInput.value) {
    fileInput.value.click()
  }
}

const onFileChangeAvatar = async (event: Event) => {
  await handleFileChangeAvatar(event, photo)
}

const handleFileChangeAvatar = async (event: Event, photo: Photo) => {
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

const handleFileChange = async (event: Event, index: number, photos: Photo[]) => {
  const target = event.target as HTMLInputElement
  const files = target.files
  if (files && files.length > 0) {
    const file = files[0]
    photos[index].error = ''
    // File size validation
    if (file.size > maxFileSize) {
      photos[index].error = 'Файл слишком большой. Максимальный размер 2МБ.'
      return
    }
    // File type validation
    if (!file.type.startsWith('image/')) {
      photos[index].error = 'Неверный тип файла. Допустимы только изображения.'
      return
    }
    photos[index].loading = true
    try {
      const formData = new FormData()
      formData.append('photo', file)
      const photoType = photos[index].photoType
      if (photos[index].id) {
        const response = await axios?.put(
          `/api/photos/${photos[index].id}?photoType=${photoType}`,
          formData,
          {
            headers: {
              'Content-Type': 'multipart/form-data',
            },
          },
        )
        photos[index].id = response?.data
      } else {
        const response = await axios?.post(`/api/photos?photoType=${photoType}`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        })
        photos[index].id = response?.data
      }
      photos[index].file = undefined
      const response = await axios?.get(`/api/photos/${photos[index].id}`, {
        responseType: 'arraybuffer',
      })
      const base64 = btoa(
        new Uint8Array(response?.data).reduce((data, byte) => data + String.fromCharCode(byte), ''),
      )
      photos[index].base64Image = `data:${response?.headers['content-type']};base64,${base64}`
    } catch (error) {
      photos[index].error = 'Ошибка при загрузке файла.'
    } finally {
      photos[index].loading = false
    }
  }
}

const loadPhotoAvatar = async () => {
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

const loadPhotos = async () => {
  try {
    const response = await axios?.get('/api/photos/my')
    if (!response) {
      throw new Error('Ошибка получения данных')
    }
    const photos = response.data
    for (let i = 0; i < photos.length; i++) {
      const photo = photos[i]
      const responsePhoto = await axios?.get(`/api/photos/${photo.id}`, {
        responseType: 'arraybuffer',
      })
      const base64 = btoa(
        new Uint8Array(responsePhoto?.data).reduce(
          (data, byte) => data + String.fromCharCode(byte),
          '',
        ),
      )
      const base64Image = `data:${responsePhoto?.headers['content-type']};base64,${base64}`
      if (photo.photoType === 'document') {
        const index = formData.photos.findIndex((p) => !p.id)
        if (index !== -1) {
          formData.photos[index].base64Image = base64Image
          formData.photos[index].id = photo.id
        }
      }
    }
  } catch (err) {
    if (axios && err instanceof AxiosError && err.response) {
      console.log(err.status)
      if (err.status === 401) {
        router.push('/login-sellers')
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

onMounted(async () => {
  try {
    const response = await axios?.get('/api/me')
    if (!response) {
      throw new Error('Ошибка получения данных')
    }
    const user = response.data
    store.setUserData(user)
    Object.assign(formData, {
      phone: user.phone,
      email: user.email,
      address: user.address,

      specializationSeller: user.specializationSeller || '',
      organizationName: user.organizationName || '',
      inn: user.inn || '',
      ogrn: user.ogrn || '',

      profile: user.profile || null,
      otherProfile: user.otherProfile || '',
    })
    console.log('role: ', user.role)
    if (user.role === 'SEAMSTRESS') {
      return
    }
  } catch (err) {
    if (axios && err instanceof AxiosError && err.response) {
      console.log(err.status)
      if (err.status === 401) {
        router.push('/login-sellers')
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
  loadPhotos()
  loadPhotoAvatar()
})

addPhoto()
addPhoto()
addPhoto()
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

.photo-card {
  width: 160px;
  background-color: rgba(234, 253, 231, 1);
  position: relative;
}

.photo-preview {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.photo-input {
  width: 160px;
}

.photo-delete-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  background-color: #eafde7;
  border-radius: 50%;
  width: 30px;
  height: 30px;
  min-width: 30px;
  padding: 0;
}

.photo-loading {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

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

.btn-text {
  color: var(--Tetriary, #eafde7);
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 0.24px;
}

.profile-title {
  color: var(--Text_Color, #00312d);
  font-size: 28px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.42px;
}

.profile-card {
  border-radius: 32px;
  background: #fff;
}
</style>
