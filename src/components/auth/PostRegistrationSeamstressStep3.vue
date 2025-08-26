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
                <span class="post-reg-text">Шаг 3</span>
              </v-col>
            </v-row>
          </v-card-title>
          <v-card-text>
            <v-form ref="form" v-model="valid">
              <v-row>
                <v-col cols="12">
                  <span class="post-reg-text">Фотографии к вашему портфолио</span>
                </v-col>
                <v-col cols="12">
                  <v-btn
                    class="post-reg-btn"
                    @click="addPortfolioPhoto"
                    :disabled="portfolioPhotos.length >= maxPhotos"
                  >
                    <v-icon start>mdi:mdi-plus</v-icon>
                    <span class="post-reg-btn-text">Добавить фото</span>
                  </v-btn>
                </v-col>
                <v-col cols="12">
                  <v-row>
                    <v-col v-for="(photo, index) in portfolioPhotos" :key="index" cols="12" md="3">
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
                            @click="deletePortfolioPhoto(index)"
                          ></v-btn>
                        </v-img>
                        <v-file-input
                          v-else
                          accept="image/*"
                          class="photo-input"
                          @change="onPortfolioFileChange($event, index)"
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
              <v-row>
                <v-col cols="12">
                  <span class="post-reg-text"> Фотографии ваших сертификатов и наград </span>
                </v-col>
                <v-col cols="12">
                  <v-btn
                    class="post-reg-btn"
                    @click="addCertificatePhoto"
                    :disabled="certificatePhotos.length >= maxPhotos"
                  >
                    <v-icon start>mdi:mdi-plus</v-icon>
                    <span class="post-reg-btn-text">Добавить фото</span>
                  </v-btn>
                </v-col>
                <v-col cols="12">
                  <v-row>
                    <v-col
                      v-for="(photo, index) in certificatePhotos"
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
                            @click="deleteCertificatePhoto(index)"
                          ></v-btn>
                        </v-img>
                        <v-file-input
                          v-else
                          accept="image/*"
                          class="photo-input"
                          @change="onCertificateFileChange($event, index)"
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
            <v-btn class="post-reg-btn" @click="goBack">
              <span class="post-reg-btn-text">Назад</span>
            </v-btn>
            <v-spacer></v-spacer>
            <v-btn class="post-reg-btn" @click="submit" :disabled="!valid">
              <span class="post-reg-btn-text">Далее</span>
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { ref, reactive, inject, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import type { VForm } from 'vuetify/components'
import type { AxiosInstance } from 'axios'
import { AxiosError } from 'axios'
import { notify } from '@kyvg/vue3-notification'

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

const portfolioPhotos = reactive<Photo[]>([{ loading: false, error: '', photoType: 'portfolio' }])
const certificatePhotos = reactive<Photo[]>([
  { loading: false, error: '', photoType: 'certificate' },
])

const addPortfolioPhoto = () => {
  if (portfolioPhotos.length < maxPhotos) {
    portfolioPhotos.push({ loading: false, error: '', photoType: 'portfolio' })
  }
}

const deletePortfolioPhoto = async (index: number) => {
  const photo = portfolioPhotos[index]
  if (photo.id) {
    try {
      await axios?.delete(`/api/photos/${photo.id}`)
      portfolioPhotos.splice(index, 1)
    } catch (error) {
      console.error('Error deleting photo:', error)
    }
  } else {
    portfolioPhotos.splice(index, 1)
  }
}

const addCertificatePhoto = () => {
  if (certificatePhotos.length < maxPhotos) {
    certificatePhotos.push({ loading: false, error: '', photoType: 'certificate' })
  }
}

const deleteCertificatePhoto = async (index: number) => {
  const photo = certificatePhotos[index]
  if (photo.id) {
    try {
      await axios?.delete(`/api/photos/${photo.id}`)
      certificatePhotos.splice(index, 1)
    } catch (error) {
      console.error('Error deleting photo:', error)
    }
  } else {
    certificatePhotos.splice(index, 1)
  }
}

const onPortfolioFileChange = async (event: Event, index: number) => {
  await handleFileChange(event, index, portfolioPhotos)
}

const onCertificateFileChange = async (event: Event, index: number) => {
  await handleFileChange(event, index, certificatePhotos)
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

const submit = async () => {
  if (form.value?.validate()) {
    console.log('submit')
    // Here you can handle the form submission, e.g., send data to the server
    await router.push('/post-registration-seamstress-step-4')
  }
}

const goBack = () => {
  router.push('/post-registration-seamstress-step-2')
}

onMounted(async () => {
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
      if (photo.photoType === 'portfolio') {
        const index = portfolioPhotos.findIndex((p) => !p.id)
        if (index !== -1) {
          portfolioPhotos[index].base64Image = base64Image
          portfolioPhotos[index].id = photo.id
        }
      } else if (photo.photoType === 'certificate') {
        const index = certificatePhotos.findIndex((p) => !p.id)
        if (index !== -1) {
          certificatePhotos[index].base64Image = base64Image
          certificatePhotos[index].id = photo.id
        }
      }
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

addPortfolioPhoto()
addPortfolioPhoto()
addPortfolioPhoto()

addCertificatePhoto()
addCertificatePhoto()
addCertificatePhoto()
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
