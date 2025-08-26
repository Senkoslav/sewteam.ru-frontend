<template>
  <v-container fluid>
    <div class="profile-title">Профиль</div>
    <v-form ref="form" v-model="valid" @submit.prevent="saveChanges">
      <div>
        <v-card class="profile-card px-3 py-1 my-4" elevation="0">
          <v-card-text>
            <v-row>
              <v-col cols="12">
                <span class="profile-title">Личные данные</span>
              </v-col>
            </v-row>
            <v-row>
              <v-col cols="12" md="8">
                <v-row>
                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="formData.lastName"
                      :rules="[rules.required, rules.name]"
                      label="Фамилия"
                      variant="outlined"
                      class="profile-edit-field"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="formData.firstName"
                      :rules="[rules.required, rules.name]"
                      label="Имя"
                      variant="outlined"
                      class="profile-edit-field"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="formData.middleName"
                      label="Отчество"
                      variant="outlined"
                      class="profile-edit-field"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="formData.address"
                      label="Адрес проживания"
                      variant="outlined"
                      class="profile-edit-field"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="formData.phone"
                      :rules="[rules.required, rules.phone]"
                      label="Номер телефона"
                      variant="outlined"
                      placeholder="+79999999999"
                      class="profile-edit-field"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="formData.experience"
                      label="Стаж в индустрии"
                      variant="outlined"
                      class="profile-edit-field"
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

        <v-row>
          <v-col cols="12" md="6">
            <v-card class="profile-card px-3 py-1 mt-6" elevation="0">
              <v-card-text>
                <v-row>
                  <v-col cols="12">
                    <span class="profile-title">Доступность</span>
                  </v-col>
                  <v-col cols="12">
                    <v-text-field
                      v-model="formData.workSchedule"
                      label="График работы"
                      variant="outlined"
                      placeholder="Фриланс"
                      class="profile-edit-field"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="12">
                    <v-text-field
                      v-model="formData.availableHours"
                      label="Доступные дни и часы для работы"
                      variant="outlined"
                      placeholder="Понедельник - вторник, с 10 до 15"
                      class="profile-edit-field"
                    ></v-text-field>
                  </v-col>
                </v-row>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="12" md="6">
            <v-card class="profile-card px-3 py-1 mt-6" elevation="0">
              <v-card-text>
                <v-row>
                  <v-col cols="12">
                    <span class="profile-title">Навыки</span>
                  </v-col>
                  <v-col cols="12">
                    <v-textarea
                      v-model="formData.mainSkills"
                      :rules="[rules.required]"
                      label="Основные навыки"
                      variant="outlined"
                      rows="2"
                      class="profile-edit-field"
                      placeholder="Основные навыки (например, шитье, кройка, вышивка и т.д.)"
                    ></v-textarea>
                  </v-col>
                  <v-col cols="12">
                    <v-textarea
                      v-model="formData.additionalSkills"
                      label="Дополнительные навыки"
                      variant="outlined"
                      rows="2"
                      class="profile-edit-field"
                      placeholder="Дополнительные навыки (например, работа с кожей, бисером и т.д.)"
                    ></v-textarea>
                  </v-col>
                </v-row>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>

        <v-row>
          <v-col cols="12" md="6">
            <v-card class="profile-card px-3 py-1 mt-6" elevation="0">
              <v-card-text>
                <v-row>
                  <v-col cols="12">
                    <span class="profile-title">Образование</span>
                  </v-col>
                  <v-col cols="12">
                    <v-text-field
                      v-model="formData.institution"
                      :rules="[rules.required]"
                      label="Учебное заведение"
                      variant="outlined"
                      class="profile-edit-field"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="12">
                    <v-text-field
                      v-model="formData.specialization"
                      :rules="[rules.required]"
                      label="Специальность"
                      variant="outlined"
                      class="profile-edit-field"
                      placeholder="Например: портной"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="12">
                    <v-text-field
                      v-model="formData.graduationYear"
                      :rules="[rules.required, rules.year]"
                      label="Год окончания"
                      variant="outlined"
                      class="profile-edit-field"
                      type="number"
                    ></v-text-field>
                  </v-col>
                </v-row>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="12" md="6">
            <v-card class="profile-card px-3 py-1 mt-6" elevation="0">
              <v-card-text>
                <v-row>
                  <v-col cols="12">
                    <span class="profile-title">Оборудование</span>
                  </v-col>
                  <v-col cols="12">
                    <v-text-field
                      v-model="formData.sewingMachineType"
                      :rules="[rules.required]"
                      label="Тип швейной машины"
                      variant="outlined"
                      class="profile-edit-field"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="12">
                    <v-text-field
                      v-model="formData.overlockPresence"
                      :rules="[rules.required]"
                      label="Наличие оверлока"
                      variant="outlined"
                      class="profile-edit-field"
                      placeholder="Например: есть"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="12">
                    <v-text-field
                      v-model="formData.otherEquipment"
                      label="Другое оборудование"
                      variant="outlined"
                      class="profile-edit-field"
                    ></v-text-field>
                  </v-col>
                </v-row>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>

        <v-row>
          <v-col cols="12" md="6">
            <v-card class="profile-card px-3 py-1 mt-6" elevation="0">
              <v-card-text>
                <v-row>
                  <v-col cols="12">
                    <span class="profile-title">Материалы</span>
                  </v-col>
                  <v-col cols="12">
                    <v-text-field
                      v-model="formData.availableMaterials"
                      :rules="[rules.required]"
                      label="Доступные материалы"
                      variant="outlined"
                      class="profile-edit-field"
                      placeholder="Ткани, нитки, фурнитура"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="12">
                    <v-textarea
                      v-model="formData.materialsComments"
                      label="Дополнительные комментарии"
                      variant="outlined"
                      rows="2"
                      class="profile-edit-field"
                    ></v-textarea>
                  </v-col>
                </v-row>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="12" md="6">
            <v-card class="profile-card px-3 py-1 mt-6" elevation="0">
              <v-card-text>
                <v-row>
                  <v-col cols="12">
                    <span class="profile-title">Предпочтения</span>
                  </v-col>
                  <v-col cols="12">
                    <v-text-field
                      v-model="formData.favoriteStyles"
                      :rules="[rules.required]"
                      label="Какие стили вам нравятся"
                      variant="outlined"
                      class="profile-edit-field"
                      placeholder="Например: Классика, спорт, casual"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="12">
                    <v-text-field
                      v-model="formData.productTypes"
                      :rules="[rules.required]"
                      label="Типы изделий"
                      variant="outlined"
                      class="profile-edit-field"
                      placeholder="Например: Платья, костюмы, сумки"
                    ></v-text-field>
                  </v-col>
                </v-row>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>

        <v-card class="profile-card px-3 py-1 mt-6" elevation="0">
          <v-card-text>
            <v-row>
              <v-col cols="12">
                <span class="profile-title">Дополнительно</span>
              </v-col>
              <v-col cols="12">
                <v-text-field
                  v-model="formData.recommendations"
                  label="Рекомендации"
                  variant="outlined"
                  class="profile-edit-field"
                  placeholder="Анастасия - 899911133322"
                ></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-textarea
                  v-model="formData.additionalComments"
                  label="Дополнительные комментарии"
                  variant="outlined"
                  rows="2"
                  class="profile-edit-field"
                ></v-textarea>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>

        <v-card class="profile-card px-3 py-1 mt-6" elevation="0">
          <v-card-text>
            <v-row>
              <v-col cols="12">
                <span class="post-reg-text">Загрузите Ваши сертификаты и награды</span>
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
                  <v-col v-for="(photo, index) in certificatePhotos" :key="index" cols="12" md="3">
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
          </v-card-text>
        </v-card>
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
import { ref, reactive, onMounted, inject } from 'vue'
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

const formData = reactive({
  lastName: '',
  firstName: '',
  middleName: '',
  address: '',
  phone: '',
  experience: '',
  workSchedule: '',
  availableHours: '',
  mainSkills: '',
  additionalSkills: '',
  institution: '',
  specialization: '',
  graduationYear: '',
  sewingMachineType: '',
  overlockPresence: '',
  otherEquipment: '',
  availableMaterials: '',
  materialsComments: '',
  favoriteStyles: '',
  productTypes: '',
  recommendations: '',
  additionalComments: '',
})

const rules = {
  required: (value: string) => !!value || 'Обязательное поле.',
  name: (value: string) => value.length >= 2 || 'Имя должно быть не менее 2 символов.',
  phone: (value: string) => {
    const pattern = /^\+7\d{10}$/
    return pattern.test(value) || 'Неверный формат номера телефона. Пример: +79999999999'
  },
  year: (value: string) => {
    const pattern = /^\d{4}$/
    return pattern.test(value) || 'Неверный формат года. Пример: 2023'
  },
}

const changeFoto = () => {
  if (fileInput.value) {
    fileInput.value.click()
  }
}

const onFileChange = async (event: Event) => {
  await handleFileChangeAvatar(event, photo)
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

const loadPhoto = async () => {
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
      experience: response.data.experience,
      workSchedule: response.data.workSchedule,
      availableHours: response.data.availableHours,
      mainSkills: response.data.mainSkills,
      additionalSkills: response.data.additionalSkills,
      institution: response.data.institution,
      specialization: response.data.specialization,
      graduationYear: response.data.graduationYear,
      sewingMachineType: response.data.sewingMachineType,
      overlockPresence: response.data.overlockPresence,
      otherEquipment: response.data.otherEquipment,
      availableMaterials: response.data.availableMaterials,
      materialsComments: response.data.materialsComments,
      favoriteStyles: response.data.favoriteStyles,
      productTypes: response.data.productTypes,
      recommendations: response.data.recommendations,
      additionalComments: response.data.additionalComments,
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
  loadPhotoAvatar()
  loadPhoto()
})

const saveChanges = async () => {
  if (form.value?.validate()) {
    try {
      await axios?.put('/api/me/profile/seamstresses', formData)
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

addPortfolioPhoto()
addPortfolioPhoto()
addPortfolioPhoto()

addCertificatePhoto()
addCertificatePhoto()
addCertificatePhoto()
</script>

<style scoped>
.profile-card {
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

.btn-text {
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
