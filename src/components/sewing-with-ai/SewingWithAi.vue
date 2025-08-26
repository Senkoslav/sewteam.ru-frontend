<template>
  <v-container class="sewing-with-ai-container">
    <v-row justify="center">
      <v-col cols="12" lg="8">
        <v-card class="py-6" elevation="0">
          <v-card-title class="text-center">
            <h1 class="ai-title">Пошив по фото с использованием ИИ</h1>
          </v-card-title>
          <v-card-text class="text-left">
            <p class="ai-text">
              Мы предлагаем уникальную услугу пошива одежды по фото с использованием передовых
              технологий искусственного интеллекта! Наша команда профессионалов и инновационные
              алгоритмы позволяют создавать индивидуальные модели, точно соответствующие вашим
              пожеланиям и стилю. Просто загрузите фотографию желаемого изделия, и наш ИИ обработает
              её, предложив вам идеальные варианты тканей, фасонов и деталей. Мы стремимся сделать
              процесс создания вашей идеальной одежды простым и увлекательным, обеспечивая высокое
              качество и уникальность каждого изделия.
            </p>
          </v-card-text>

          <v-card-text>
            <v-form ref="form" @submit.prevent="submitForm">
              <v-row>
                <!-- Photo Upload Section -->
                <v-col cols="12">
                  <h2 class="ai-title mb-4">Загрузите Ваше одежды и фото желаемого стиля</h2>
                  <v-btn
                    variant="text"
                    class="ai-text-btn"
                    prepend-icon="mdi:mdi-help-circle-outline"
                    @click="showFotoDialog = true"
                    >Как правильно делать фото</v-btn
                  >

                  <DialogMini v-model="showFotoDialog" title="Как правильно делать фото">
                    <div class="dialog">
                      <h3>1. Освещение</h3>
                      <ul>
                        <li>
                          Используйте естественное освещение, чтобы избежать теней и искажений
                          цвета. Лучше всего фотографировать в светлое время суток.
                        </li>
                        <li>
                          Избегайте прямых солнечных лучей, которые могут создать резкие тени.
                          Мягкий рассеянный свет — ваш лучший друг.
                        </li>
                      </ul>

                      <h3>2. Фон</h3>
                      <ul>
                        <li>
                          Выберите нейтральный и однотонный фон, чтобы ваш объект не сливался с ним.
                          Белый или светло-серый фон идеально подойдут.
                        </li>
                        <li>
                          Убедитесь, что фон не отвлекает внимание от предмета, который вы
                          фотографируете.
                        </li>
                      </ul>

                      <h3>3. Угол съемки</h3>
                      <ul>
                        <li>
                          Снимайте с разных ракурсов, чтобы показать все детали. Лучше всего делать
                          фотографии спереди, сбоку и сзади.
                        </li>
                        <li>
                          Если вы фотографируете одежду, постарайтесь, чтобы она была на модели или
                          на вешалке, чтобы показать ее форму и посадку.
                        </li>
                      </ul>

                      <h3>4. Качество изображения</h3>
                      <ul>
                        <li>
                          Используйте камеру с высоким разрешением. Смартфоны последних моделей
                          обычно делают отличные снимки.
                        </li>
                        <li>
                          Убедитесь, что фотографии четкие и не размытые. Избегайте использования
                          зума, если это возможно.
                        </li>
                      </ul>

                      <h3>5. Детали</h3>
                      <ul>
                        <li>
                          Сделайте крупные планы важных деталей, таких как швы, пуговицы, карманы и
                          другие элементы, которые могут быть важны для пошива.
                        </li>
                        <li>
                          Если у вас есть особые пожелания по дизайну или материалам, не забудьте их
                          зафиксировать на фото.
                        </li>
                      </ul>

                      <h3>6. Дополнительные материалы</h3>
                      <ul>
                        <li>
                          Если у вас есть образцы тканей или другие элементы, которые вы хотите
                          использовать, сделайте их фотографии и добавьте к основным.
                        </li>
                      </ul>

                      <p>
                        После того как вы сделали фотографии, проверьте их на наличие всех
                        необходимых деталей. Если у вас есть вопросы или нужна помощь, не
                        стесняйтесь обращаться к нам!
                      </p>

                      <p>
                        Спасибо, что выбрали нашу услугу. Мы с нетерпением ждем ваших фотографий и
                        готовы помочь вам создать что-то уникальное!
                      </p>
                    </div>
                  </DialogMini>
                  <v-row>
                    <v-col cols="12" md="4">
                      <v-file-input
                        v-model="frontPhoto"
                        label="Лицевая (в полный рост)"
                        prepend-icon="mdi:mdi-camera"
                        accept="image/*"
                        show-size
                        variant="outlined"
                        class="ai-file-input"
                        base-color="primary"
                      ></v-file-input>
                    </v-col>
                    <v-col cols="12" md="4">
                      <v-file-input
                        v-model="sidePhoto"
                        label="Боковая (в полный рост)"
                        prepend-icon="mdi:mdi-camera"
                        accept="image/*"
                        show-size
                        variant="outlined"
                        class="ai-file-input"
                        base-color="primary"
                      ></v-file-input>
                    </v-col>
                    <v-col cols="12" md="4">
                      <v-file-input
                        v-model="stylePhoto"
                        label="Фото желаемого стиля (опционально)"
                        prepend-icon="mdi:mdi-camera"
                        accept="image/*"
                        show-size
                        variant="outlined"
                        class="ai-file-input"
                        base-color="primary"
                      ></v-file-input>
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col cols="12" md="12">
                      <v-chip-group v-model="selectedSewingType" mandatory>
                        <v-chip color="green" prepend-icon="mdi:mdi-needle" value="sew">
                          <span class="ai-chip">Пошить</span>
                        </v-chip>
                        <v-chip color="primary" prepend-icon="mdi:mdi-refresh" value="resew">
                          <span class="ai-chip">Перешить</span>
                        </v-chip>
                        <v-chip color="primary" prepend-icon="mdi:mdi-wrench" value="repair">
                          <span class="ai-chip">Отремонтировать</span>
                        </v-chip>
                      </v-chip-group>
                    </v-col>
                  </v-row>
                </v-col>

                <!-- Body Measurements Section -->
                <v-col cols="12">
                  <h2 class="ai-title mb-4">Размеры фигуры</h2>
                  <v-btn
                    variant="text"
                    class="ai-text-btn"
                    prepend-icon="mdi:mdi-help-circle-outline"
                    @click="showDialog = true"
                  >
                    <span class="ai-text-btn-wrap">
                      Как измерить объем бедер, талию и обхват груди
                    </span>
                  </v-btn>
                  <DialogMini
                    v-model="showDialog"
                    title="Как измерить объем бедер, талию и обхват груди"
                  >
                    <div class="dialog">
                      <h3>1. Подготовьте необходимые инструменты</h3>
                      <ul>
                        <li>Мягкая сантиметровая лента.</li>
                        <li>Зеркало для проверки правильности измерений.</li>
                        <li>Блокнот и ручка для записи результатов.</li>
                      </ul>

                      <h3>2. Измерение обхвата груди</h3>
                      <ul>
                        <li>Встаньте прямо, расслабьте плечи и руки.</li>
                        <li>
                          Оберните сантиметровую ленту вокруг самой широкой части груди, обычно это
                          уровень сосков.
                        </li>
                        <li>Убедитесь, что лента параллельна полу и не слишком тугая.</li>
                        <li>Запишите полученное значение.</li>
                      </ul>

                      <h3>3. Измерение талии</h3>
                      <ul>
                        <li>Найдите самую узкую часть талии, обычно это чуть выше пупка.</li>
                        <li>
                          Оберните сантиметровую ленту вокруг этой области, убедившись, что она не
                          слишком тугая.
                        </li>
                        <li>Запишите полученное значение.</li>
                      </ul>

                      <h3>4. Измерение бедер</h3>
                      <ul>
                        <li>Встаньте прямо и найдите самую широкую часть бедер.</li>
                        <li>
                          Оберните сантиметровую ленту вокруг этой области, следя за тем, чтобы
                          лента была параллельна полу.
                        </li>
                        <li>Запишите полученное значение.</li>
                      </ul>

                      <h3>5. Проверка результатов</h3>
                      <p>
                        После того как вы сделали все измерения, проверьте их на точность. Если
                        возможно, попросите кого-то помочь вам с измерениями для большей точности.
                      </p>

                      <p>
                        Если у вас возникли вопросы или вам нужна помощь, не стесняйтесь обращаться
                        к нам!
                      </p>

                      <p>
                        Спасибо, что выбрали нашу услугу. Мы с нетерпением ждем ваших измерений и
                        готовы помочь вам создать идеальную одежду!
                      </p>
                    </div>
                  </DialogMini>
                  <v-row>
                    <v-col cols="12" md="6">
                      <v-select
                        v-model="gender"
                        :items="['Мужской', 'Женский']"
                        label="Выберите пол"
                        variant="outlined"
                        class="ai-text-edit"
                      ></v-select>
                    </v-col>
                    <v-col cols="12" md="6">
                      <v-text-field
                        v-model="weight"
                        label="Ваш вес"
                        type="number"
                        variant="outlined"
                        class="ai-text-edit"
                      ></v-text-field>
                    </v-col>
                    <v-col cols="12" md="6">
                      <v-text-field
                        v-model="chestCircumference"
                        label="Укажите ваш точный обхват груди"
                        type="number"
                        variant="outlined"
                        class="ai-text-edit"
                      ></v-text-field>
                    </v-col>
                    <v-col cols="12" md="6">
                      <v-text-field
                        v-model="legSleeveLength"
                        label="Длина ног/рукава"
                        type="number"
                        variant="outlined"
                        class="ai-text-edit"
                      ></v-text-field>
                    </v-col>
                    <v-col cols="12" md="6">
                      <v-text-field
                        v-model="shoulderWidth"
                        label="Ширина плеч"
                        type="number"
                        variant="outlined"
                        class="ai-text-edit"
                      ></v-text-field>
                    </v-col>
                    <v-col cols="12" md="6">
                      <v-text-field
                        v-model="faceType"
                        label="Тип лица"
                        variant="outlined"
                        class="ai-text-edit"
                      ></v-text-field>
                    </v-col>
                  </v-row>
                </v-col>

                <!-- Additional Information Section -->
                <v-col cols="12">
                  <h2 class="ai-title mb-4">Дополнительно</h2>
                  <v-row>
                    <v-col cols="12" md="6">
                      <v-select
                        v-model="additionalGender"
                        :items="['Мужской', 'Женский']"
                        label="Выберите пол"
                        variant="outlined"
                        class="ai-text-edit"
                      ></v-select>
                    </v-col>
                    <v-col cols="12" md="6">
                      <v-textarea
                        v-model="specialPreferences"
                        label="Особые предпочтения"
                        variant="outlined"
                        class="ai-text-edit"
                      ></v-textarea>
                    </v-col>
                  </v-row>
                </v-col>

                <!-- Preferences Section -->
                <v-col cols="12">
                  <h2 class="ai-title mb-4">Предпочтения</h2>
                  <v-row>
                    <v-col cols="12" md="6">
                      <v-select
                        v-model="fit"
                        :items="['Свободная', 'Приталенная', 'Облегающая']"
                        label="Выберите посадку"
                        variant="outlined"
                        class="ai-text-edit"
                      ></v-select>
                    </v-col>
                    <v-col cols="12" md="6">
                      <v-select
                        v-model="liningType"
                        :items="['Шелк', 'Хлопок', 'Синтетика']"
                        label="Выберите тип подкладки"
                        variant="outlined"
                        class="ai-text-edit"
                      ></v-select>
                    </v-col>
                  </v-row>
                </v-col>

                <!-- Garment Details Section -->
                <v-col cols="12">
                  <h2 class="ai-title mb-4">Изделие</h2>
                  <v-row>
                    <v-col cols="12" md="6">
                      <v-select
                        v-model="hardware"
                        :items="['Молния', 'Пуговицы', 'Кнопки']"
                        label="Выберите фурнитуру"
                        variant="outlined"
                        class="ai-text-edit"
                      ></v-select>
                    </v-col>
                    <v-col cols="12" md="6">
                      <v-select
                        v-model="garmentLength"
                        :items="['Короткое', 'Среднее', 'Длинное']"
                        label="Выберите длину изделия"
                        variant="outlined"
                        class="ai-text-edit"
                      ></v-select>
                    </v-col>
                    <v-col cols="12" md="6">
                      <v-select
                        v-model="garmentType"
                        :items="['Платье', 'Брюки', 'Рубашка']"
                        label="Выберите тип изделия"
                        variant="outlined"
                        class="ai-text-edit"
                      ></v-select>
                    </v-col>
                    <v-col cols="12" md="6">
                      <v-text-field
                        v-model="model"
                        label="Выберите модель"
                        variant="outlined"
                        class="ai-text-edit"
                      ></v-text-field>
                    </v-col>
                  </v-row>
                </v-col>

                <!-- Fabric Section -->
                <v-col cols="12">
                  <h2 class="ai-title mb-4">Ткань</h2>
                  <v-row>
                    <v-col cols="12">
                      <h3 class="ai-subtitle mb-2">Выбрать ткань</h3>
                      <v-carousel hide-delimiters>
                        <v-carousel-item v-for="(fabric, i) in fabrics" :key="i" :src="fabric.src">
                          <v-chip class="ma-2" color="primary" text-color="white">
                            {{ fabric.name }}
                          </v-chip>
                        </v-carousel-item>
                      </v-carousel>
                    </v-col>
                    <v-col cols="12">
                      <h3 class="ai-subtitle mb-2">Использовать свою ткань</h3>
                      <v-row>
                        <v-col cols="12" md="4">
                          <v-text-field
                            v-model="fabricComposition"
                            label="Укажите состав"
                            variant="outlined"
                            class="ai-text-edit"
                          ></v-text-field>
                        </v-col>
                        <v-col cols="12" md="4">
                          <v-text-field
                            v-model="fabricMaterial"
                            label="Укажите материал"
                            variant="outlined"
                            class="ai-text-edit"
                          ></v-text-field>
                        </v-col>
                        <v-col cols="12" md="4">
                          <v-text-field
                            v-model="fabricColor"
                            label="Укажите цвет"
                            variant="outlined"
                            class="ai-text-edit"
                          ></v-text-field>
                        </v-col>
                        <v-col cols="12">
                          <v-file-input
                            v-model="fabricPhoto"
                            label="Загрузите фото ткани"
                            prepend-icon="mdi:mdi-camera"
                            accept="image/*"
                            show-size
                            variant="outlined"
                            class="ai-file-input"
                            base-color="primary"
                          ></v-file-input>
                          <v-btn
                            variant="text"
                            class="ai-text-btn"
                            prepend-icon="mdi:mdi-help-circle-outline"
                            @click="showFotoDialog = true"
                            >Как правильно делать фото</v-btn
                          >
                        </v-col>
                      </v-row>
                    </v-col>
                  </v-row>
                </v-col>

                <!-- Agreement and Submission Section -->
                <v-col cols="12">
                  <v-checkbox
                    v-model="agreeVirtualImage"
                    label="Согласие с виртуальным образом"
                    class="ai-checkbox"
                    color="primary"
                    hide-details
                  ></v-checkbox>
                  <v-checkbox
                    v-model="agreeTermsPayment"
                    label="Согласие с условиями и оплатой"
                    class="ai-checkbox"
                    color="primary"
                    hide-details
                  ></v-checkbox>
                  <v-checkbox
                    v-model="orderWithGuarantee"
                    label="Заказать с гарантией"
                    class="ai-checkbox"
                    color="primary"
                    hide-details
                  ></v-checkbox>
                </v-col>

                <v-col cols="12" md="6">
                  <v-btn
                    type="submit"
                    color="primary"
                    class="ai-btn"
                    size="large"
                    @click="onClickButton()"
                  >
                    Отправить заявку
                  </v-btn>
                </v-col>

                <v-col cols="12" md="6" align="end">
                  <v-btn variant="text" class="ai-text-btn" @click="onClickButtonGuarantee()"
                    >Подробнее о гарантии</v-btn
                  >
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="12" lg="4">
        <v-card class="ai-preview pa-6">
          <v-card-title class="text-center">
            <h2 class="ai-preview-text">Превью</h2>
          </v-card-title>
          <v-card-text>
            <v-img
              src="/sewing-with-ai/preview.svg"
              alt="Preview"
              class="preview-image"
              cover
            ></v-img>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import DialogMini from '@/components/ui/DialogMini.vue'

const showDialog = ref(false)
const showFotoDialog = ref(false)

const router = useRouter()

// Form data
const form = ref(null)
const frontPhoto = ref(null)
const sidePhoto = ref(null)
const stylePhoto = ref(null)
const selectedSewingType = ref('sew')
const gender = ref(null)
const weight = ref(null)
const chestCircumference = ref(null)
const legSleeveLength = ref(null)
const shoulderWidth = ref(null)
const faceType = ref(null)
const additionalGender = ref(null)
const specialPreferences = ref(null)
const fit = ref(null)
const liningType = ref(null)
const hardware = ref(null)
const garmentLength = ref(null)
const garmentType = ref(null)
const model = ref(null)
const fabricComposition = ref(null)
const fabricMaterial = ref(null)
const fabricColor = ref(null)
const fabricPhoto = ref(null)
const agreeVirtualImage = ref(false)
const agreeTermsPayment = ref(false)
const orderWithGuarantee = ref(false)

// Fabric data
const fabrics = ref([
  { name: 'Хлопок', src: '/sewing-with-ai/cotton.jpg' },
  { name: 'Хлопок', src: '/sewing-with-ai/cotton.jpg' },
  { name: 'Хлопок', src: '/sewing-with-ai/cotton.jpg' },
  { name: 'Хлопок', src: '/sewing-with-ai/cotton.jpg' },
])

// Form submission
const submitForm = () => {
  console.log('Form submitted!')
  // Here you would handle form submission logic, e.g., sending data to an API
  console.log('frontPhoto', frontPhoto.value)
  console.log('sidePhoto', sidePhoto.value)
  console.log('stylePhoto', stylePhoto.value)
  console.log('selectedSewingType', selectedSewingType.value)
  console.log('gender', gender.value)
  console.log('weight', weight.value)
  console.log('chestCircumference', chestCircumference.value)
  console.log('legSleeveLength', legSleeveLength.value)
  console.log('shoulderWidth', shoulderWidth.value)
  console.log('faceType', faceType.value)
  console.log('additionalGender', additionalGender.value)
  console.log('specialPreferences', specialPreferences.value)
  console.log('fit', fit.value)
  console.log('liningType', liningType.value)
  console.log('hardware', hardware.value)
  console.log('garmentLength', garmentLength.value)
  console.log('garmentType', garmentType.value)
  console.log('model', model.value)
  console.log('fabricComposition', fabricComposition.value)
  console.log('fabricMaterial', fabricMaterial.value)
  console.log('fabricColor', fabricColor.value)
  console.log('fabricPhoto', fabricPhoto.value)
  console.log('agreeVirtualImage', agreeVirtualImage.value)
  console.log('agreeTermsPayment', agreeTermsPayment.value)
  console.log('orderWithGuarantee', orderWithGuarantee.value)
}

const onClickButtonGuarantee = () => {
  console.log(`Click`)
  router.push('/warranty')
}

const onClickButton = () => {
  console.log(`Click`)
  router.push('/under-construction')
}
</script>

<style scoped>
.sewing-with-ai-container {
}

.preview-image {
  width: 100%;
  height: 650px;
  object-fit: cover;
}

.ai-title {
  color: var(--Main, #181b11);
  text-align: left;
  font-family: Poppins;
  font-size: 32px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.ai-subtitle {
  color: var(--Main, #181b11);
  text-align: left;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.36px;
}

.ai-text {
  color: #181b11;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}

.ai-preview {
  border-radius: 16px;
  border: 1px solid rgba(0, 0, 0, 0.2);
  background: #fff;
}

.ai-preview-text {
  color: #000;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}

.ai-text-btn {
  color: rgba(24, 27, 17, 0.8);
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
  overflow-wrap: break-word; /* разрешает перенос слов */
  word-wrap: break-word;
  white-space: normal;
}

.ai-text-btn-wrap {
  overflow-wrap: break-word; /* разрешает перенос слов */
  word-wrap: break-word;
  white-space: normal;
}

.ai-text-btn {
  color: rgba(24, 27, 17, 0.8);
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
  overflow-wrap: break-word; /* разрешает перенос слов */
  word-wrap: break-word;
  white-space: normal;
}

.ai-file-input {
  color: var(--Text_Color, #00312d);
  text-align: center;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}

.ai-chip {
  color: var(--Text_Color, #00312d);
  text-align: center;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}

.ai-text-edit {
  color: rgba(0, 49, 45, 0.95);
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}

.ai-checkbox {
  color: var(--Text_Color, #00312d);
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
  height: 2rem;
}

.ai-btn {
  border-radius: 16px;
  background: var(--Button_Color, #3a7817);
}

.dialog {
  font-family: Manrope;
}

.dialog h2 {
  color: #181b11;
}

.dialog h3 {
  color: #181b11;
}

.dialog p {
  line-height: 1.6;
  color: #666;
}

.dialog ul {
  margin: 10px 0;
  padding-left: 20px;
}

.dialog ul li {
  margin-bottom: 5px;
  color: #181b11;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}
</style>
