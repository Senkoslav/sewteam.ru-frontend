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
                <span class="post-reg-text">Шаг 2</span>
              </v-col>
            </v-row>
          </v-card-title>
          <v-card-text>
            <v-form ref="form" v-model="valid">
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
                <v-col cols="12" md="6" v-if="showOgrn">
                  <v-text-field
                    v-model="formData.ogrn"
                    :label="ogrnLabel"
                    placeholder="774545647"
                    variant="outlined"
                    class="post-reg-text-field"
                  ></v-text-field>
                </v-col>
              </v-row>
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
                    <v-col v-for="(photo, index) in formData.photos" :key="index" cols="12" md="3">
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
            </v-form>
          </v-card-text>
          <v-card-actions>
            <v-btn class="post-reg-btn" @click="back">
              <span class="post-reg-btn-text">Назад</span>
            </v-btn>
            <v-spacer></v-spacer>
            <v-btn class="post-reg-btn" :disabled="!valid" @click="submit">
              <span class="post-reg-btn-text">Далее</span>
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { ref, reactive, computed, inject, onMounted } from 'vue'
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
const maxPhotos = 4
const maxFileSize = 2 * 1024 * 1024 // 2MB

interface Photo {
  id?: number
  base64Image?: string
  file?: File
  loading?: boolean
  error?: string
  photoType?: string
}

// Reactive object for form data
const formData = reactive({
  specializationSeller: '',
  organizationName: '',
  inn: '',
  ogrn: '',
  photos: [] as Photo[],
})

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

// Form submission handler
const submit = async () => {
  if (form.value?.validate()) {
    saveChanges()
    console.log('Form submitted:', formData)
    await router.push('/post-registration-seller-step-3')
  }
}

async function saveChanges() {
  try {
    await axios?.put('/api/me/profile/step02', formData)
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

const back = async () => {
  await router.push('/post-registration-seller')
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
    store.setUserData(response.data)
    const user = response.data
    console.log(user)
    Object.assign(formData, {
      specializationSeller: user.specializationSeller || '',
      organizationName: user.organizationName || '',
      inn: user.inn || '',
      ogrn: user.ogrn || '',
    })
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
</style>
