<template>
  <v-container fluid class="order-container">
    <div v-if="loading">Загрузка...</div>
    <div v-else>
      <v-card class="order-card pa-0 ma-0" elevation="0">
        <v-card-title class="order-title">{{ title }}</v-card-title>
        <v-card-text>
          <v-form @submit.prevent="submitOrder">
            <v-row>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="formData.dimensions"
                  label="Укажите точные размеры и количество"
                  variant="outlined"
                  density="compact"
                  class="order-input"
                  prepend-inner-icon="mdi:mdi-ruler"
                  :rules="[(value) => !!value || 'Размеры обязательны для заполнения']"
                ></v-text-field>
                <v-text-field
                  v-model="formData.defectDescription"
                  label="Опишите дефект (если есть) или оставьте свои комментарии"
                  variant="outlined"
                  density="compact"
                  class="order-input"
                  prepend-inner-icon="mdi:mdi-alert-circle-outline"
                ></v-text-field>
                <v-row>
                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="formData.paymentMethod"
                      label="Выберите способ оплаты"
                      variant="outlined"
                      density="compact"
                      class="order-input"
                      prepend-inner-icon="mdi:mdi-credit-card-outline"
                      :rules="[(value) => !!value || 'Способ оплаты обязателен для заполнения']"
                      readonly
                    ></v-text-field>
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-select
                      v-model="formData.deliveryMethod"
                      label="Выберите способ доставки"
                      variant="outlined"
                      density="compact"
                      class="order-input"
                      prepend-inner-icon="mdi:mdi-truck-delivery-outline"
                      :rules="[(value) => !!value || 'Способ доставки обязателен для заполнения']"
                      :items="deliveryMethods"
                      item-title="text"
                      item-value="value"
                    ></v-select>
                  </v-col>
                </v-row>
                <v-text-field
                  v-model="formData.seamstress"
                  :label="
                    props.seamstress
                      ? `Швея: ${props.seamstress}`
                      : 'Швея: будет назначена на следующем шаге'
                  "
                  variant="outlined"
                  density="compact"
                  class="order-input"
                  prepend-inner-icon="mdi:mdi-account-outline"
                  readonly
                ></v-text-field>
                <v-row>
                  <v-col cols="12" md="6">
                    <v-card class="order-upload-card">
                      <v-icon icon="mdi:mdi-camera" size="48"></v-icon>
                      <p class="order-upload-text">Прикрепить фото изделия</p>
                      <v-file-input
                        v-model="formData.photo"
                        accept="image/*"
                        variant="outlined"
                        base-color="primary"
                        density="compact"
                        class="order-input"
                        show-size
                        @change="handlePhotoChange"
                      ></v-file-input>
                      <v-img
                        v-if="photoPreview"
                        :src="photoPreview"
                        max-height="100"
                        max-width="100"
                      ></v-img>
                    </v-card>
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-card class="order-upload-card">
                      <v-icon icon="mdi:mdi-video" size="48"></v-icon>
                      <p class="order-upload-text">Прикрепить видео изделия</p>
                      <v-file-input
                        v-model="formData.video"
                        accept="video/*"
                        variant="outlined"
                        base-color="primary"
                        density="compact"
                        class="order-input"
                        show-size
                        @change="handleVideoChange"
                      ></v-file-input>
                      <video
                        v-if="videoPreview"
                        :src="videoPreview"
                        max-height="100"
                        max-width="100"
                        controls
                      ></video>
                    </v-card>
                  </v-col>
                </v-row>
                
                <!-- Компонент расчета доставки Яндекс -->
                <div v-if="formData.deliveryMethod === 'yandex'" class="mt-4">
                  <YandexDeliveryCalculator
                    ref="deliveryCalculator"
                    :service-id="props.serviceId"
                    :service-name="props.title"
                    :service-price="props.price || 0"
                    @delivery-selected="onDeliverySelected"
                  />
                </div>
                
                <div class="checkbox-group">
                  <v-checkbox
                    v-model="formData.agreementPersonalData"
                    label="Согласие с правилами обработки персональных данных"
                    class="order-checkbox"
                    color="primary"
                    :rules="[
                      (value) =>
                        !!value || 'Необходимо согласие с правилами обработки персональных данных',
                    ]"
                  >
                    <template v-slot:label>
                      <div>
                        Согласие с
                        <a href="#" @click.prevent="showDialogPersonal = true"> правилами </a>
                        обработки персональных данных
                      </div>
                    </template>
                  </v-checkbox>
                  <DialogMini
                    v-model="showDialogPersonal"
                    title="Правила обработки персональных данных"
                  >
                    <p>
                      Мы ценим вашу конфиденциальность и стремимся защищать ваши персональные
                      данные. Настоящие правила описывают, как мы собираем, используем и защищаем
                      вашу информацию.
                    </p>

                    <h3>1. Сбор персональных данных</h3>
                    <p>Мы можем собирать следующие типы персональных данных:</p>
                    <ul>
                      <li>Имя и фамилия</li>
                      <li>Контактная информация (телефон, электронная почта)</li>
                      <li>Адрес доставки</li>
                      <li>Информация о заказах и предпочтениях</li>
                    </ul>

                    <h3>2. Цели обработки данных</h3>
                    <p>Ваши персональные данные могут использоваться для следующих целей:</p>
                    <ul>
                      <li>Обработка и выполнение заказов</li>
                      <li>Связь с вами по вопросам, связанным с вашими заказами</li>
                      <li>Улучшение качества наших услуг и пользовательского опыта</li>
                      <li>
                        Отправка информационных и рекламных материалов (при наличии вашего согласия)
                      </li>
                    </ul>

                    <h3>3. Защита персональных данных</h3>
                    <p>
                      Мы принимаем все необходимые меры для защиты ваших персональных данных от
                      несанкционированного доступа, изменения или уничтожения. Используем
                      современные технологии и процедуры безопасности.
                    </p>

                    <h3>4. Передача данных третьим лицам</h3>
                    <p>
                      Ваши персональные данные могут быть переданы третьим лицам только в следующих
                      случаях:
                    </p>
                    <ul>
                      <li>Согласие пользователя на передачу данных</li>
                      <li>
                        Необходимость передачи данных для выполнения заказа (например, курьерским
                        службам)
                      </li>
                      <li>Требования законодательства</li>
                    </ul>

                    <h3>5. Ваши права</h3>
                    <p>Вы имеете право:</p>
                    <ul>
                      <li>Запрашивать доступ к своим персональным данным</li>
                      <li>Исправлять неточные данные</li>
                      <li>Запрашивать удаление своих данных</li>
                      <li>Отзывать согласие на обработку данных в любое время</li>
                    </ul>

                    <h3>6. Изменения в правилах</h3>
                    <p>
                      Мы оставляем за собой право вносить изменения в настоящие правила. Все
                      изменения будут опубликованы на нашем сайте, и мы рекомендуем периодически их
                      просматривать.
                    </p>

                    <p>
                      Если у вас есть вопросы или комментарии по поводу обработки ваших персональных
                      данных, пожалуйста, свяжитесь с нами!
                    </p>
                  </DialogMini>
                  <v-checkbox
                    v-model="formData.agreementTermsPayment"
                    label="Согласие с условиями и оплатой"
                    class="order-checkbox"
                    color="primary"
                    :rules="[(value) => !!value || 'Необходимо согласие с условиями и оплатой']"
                  >
                    <template v-slot:label>
                      <div>
                        Согласие с
                        <a href="#" @click.prevent="showDialogAgree = true"> условиями </a>
                        и оплатой
                      </div>
                    </template>
                  </v-checkbox>
                  <DialogMini v-model="showDialogAgree" title="Согласие с условиями и оплатой">
                    <p>
                      Перед тем как завершить заказ, пожалуйста, внимательно ознакомьтесь с
                      условиями и правилами оплаты.
                    </p>

                    <h3>1. Условия оказания услуг</h3>
                    <p>
                      Мы предоставляем услуги пошива на основе предоставленных вами материалов и
                      размеров. Обратите внимание на следующие моменты:
                    </p>
                    <ul>
                      <li>
                        Все изделия изготавливаются индивидуально, поэтому возврат и обмен не
                        предусмотрены.
                      </li>
                      <li>
                        Сроки выполнения заказа зависят от сложности изделия и загруженности
                        производства.
                      </li>
                      <li>
                        Мы оставляем за собой право вносить изменения в сроки выполнения заказа, о
                        чем вы будете уведомлены заранее.
                      </li>
                    </ul>

                    <h3>2. Оплата</h3>
                    <p>Оплата за услуги производится следующим образом:</p>
                    <ul>
                      <li>Предоплата в размере 50% от общей стоимости заказа.</li>
                      <li>Оставшаяся сумма оплачивается при получении готового изделия.</li>
                      <li>Оплата может быть произведена наличными или безналичным расчетом.</li>
                    </ul>

                    <h3>3. Конфиденциальность</h3>
                    <p>
                      Мы гарантируем защиту ваших персональных данных. Вся информация,
                      предоставленная вами, будет использоваться исключительно для выполнения вашего
                      заказа.
                    </p>

                    <h3>4. Согласие</h3>
                    <p>
                      Нажимая кнопку "Подтвердить заказ", вы подтверждаете, что ознакомлены с
                      условиями оказания услуг и согласны с ними.
                    </p>

                    <p>
                      Если у вас есть вопросы или вам нужна дополнительная информация, пожалуйста,
                      свяжитесь с нашей службой поддержки.
                    </p>

                    <p>Спасибо за выбор нашей услуги! Мы с нетерпением ждем вашего заказа.</p>
                  </DialogMini>
                  <v-checkbox
                    v-model="formData.orderWithGuarantee"
                    label="Заказать с гарантией"
                    class="order-checkbox"
                    color="primary"
                    hide-details
                  >
                    <template v-slot:label>
                      <div>
                        Заказать с
                        <a href="#" @click.prevent="showDialog = true"> гарантией </a>
                      </div>
                    </template>
                  </v-checkbox>
                  <div>
                    <DialogMini v-model="showDialog" title="Условия гарантии">
                      <p>Страхование предоставляется: [Полное название страховой компании].</p>
                      <br />
                      <p>
                        Лицензия: [Полное название лицензирующего органа] № [Номер лицензии] от
                        [Дата выдачи].
                      </p>
                      <br />
                      <p>Официальный сайт: [Ссылка на сайт страховой компании].</p>
                      <br />
                      <p>
                        Страховые случаи: [Более подробное описание покрываемых случаев, например,
                        «включают брак ткани, неровные швы, несоответствие размеров и невыполнение
                        заказа»]. Порядок действий: [Подробная инструкция по подаче заявки и срокам
                        рассмотрения]. Юридическое примечание: Сервис действует в рамках договора со
                        страховой компанией. Пользователи соглашаются с условиями страхования при
                        оформлении заказа.
                      </p>
                    </DialogMini>
                  </div>
                </div>
              </v-col>
              <v-col cols="12" md="6" class="pe-0">
                <v-card class="order-info-card" elevation="0">
                  <v-card-text class="pa-0 ma-0">
                    <v-row class="order-info-row">
                      <v-col class="order-info-block">
                        <h3 class="order-info-title">Итоговая стоимость</h3>
                        <p class="order-info-value">{{ formData.price }} ₽</p>
                      </v-col>
                      <v-col class="order-info-block">
                        <h3 class="order-info-title">Срок доставки</h3>
                        <p class="order-info-value">{{ formData.deliveryTime }}</p>
                      </v-col>
                    </v-row>
                    <p class="order-description pa-4">{{ description }}</p>
                  </v-card-text>
                </v-card>
                <v-row align="center" justify="end" alignContent="end">
                  <v-col cols="12" md="8">
                    <v-row align="center">
                      <template v-if="formData.orderWithGuarantee">
                        <v-col cols="12" md="8">
                          <v-checkbox
                            v-model="formData.acceptGuarantee"
                            label="Принять условия гарантии"
                            color="primary"
                            :rules="[
                              (value) =>
                                !formData.orderWithGuarantee ||
                                !!value ||
                                'Необходимо принять условия гарантии',
                            ]"
                          >
                            <template v-slot:label>
                              <div>
                                Принять условия
                                <a href="#" @click.prevent="showDialog = true"> гарантии </a>
                              </div>
                            </template>
                          </v-checkbox>
                        </v-col>
                      </template>
                    </v-row>
                  </v-col>
                  <v-col cols="auto" md="4">
                    <div style="display: flex; justify-content: flex-end">
                      <v-btn
                        :disabled="
                          !(
                            (!formData.orderWithGuarantee || formData.acceptGuarantee) &&
                            formData.agreementTermsPayment &&
                            formData.agreementPersonalData
                          )
                        "
                        type="submit"
                        class="order-button mt-2"
                        >Заказать</v-btn
                      >
                    </div>
                  </v-col>
                </v-row>
              </v-col>
            </v-row>
          </v-form>
        </v-card-text>
      </v-card>
    </div>
  </v-container>
</template>

<script setup lang="ts">
import { reactive, ref, inject } from 'vue'
import DialogMini from '@/components/ui/DialogMini.vue'
import YandexDeliveryCalculator from '@/components/delivery/YandexDeliveryCalculator.vue'
import { notify } from '@kyvg/vue3-notification'
import { type AxiosInstance } from 'axios'
import { useRouter } from 'vue-router'
import { useSystemMessage } from '@/composables/useSystemMessage'

const sender = useSystemMessage()

const router = useRouter()

interface Props {
  serviceId: string
  title: string
  price: number | undefined
  deliveryTime: number | undefined
  description: string
  seamstress: string
}

const axios = inject<AxiosInstance>('axios')

const props = defineProps<Props>()

const showDialog = ref(false)
const showDialogPersonal = ref(false)
const showDialogAgree = ref(false)

const formData = reactive({
  dimensions: '',
  defectDescription: '',
  paymentMethod: 'Оплата картой',
  deliveryMethod: '',
  seamstress: props.seamstress,
  photo: null,
  video: null,
  agreementPersonalData: false,
  agreementTermsPayment: false,
  orderWithGuarantee: false,
  acceptGuarantee: false,
  deliveryTime: props.deliveryTime,
  price: props.price,
})

const deliveryMethods = [
  { text: 'Самовывоз', value: 'pickup' },
  { text: 'Яндекс.Доставка', value: 'yandex' },
  { text: 'Почта России', value: 'post' },
  { text: 'Курьерская служба', value: 'courier' }
]
const loading = ref(false)
const deliveryCalculator = ref<InstanceType<typeof YandexDeliveryCalculator> | null>(null)
const selectedDeliveryOffer = ref<any>(null)

const photoPreview = ref<string | null>(null)
const videoPreview = ref<string | null>(null)

const handlePhotoChange = (files: File[] | File | null) => {
  if (files) {
    const file = Array.isArray(files) ? files[0] : files
    if (file instanceof File) {
      photoPreview.value = URL.createObjectURL(file)
    }
  } else {
    photoPreview.value = null
  }
}

const handleVideoChange = (files: File[] | File | null) => {
  if (files) {
    const file = Array.isArray(files) ? files[0] : files
    if (file instanceof File) {
      videoPreview.value = URL.createObjectURL(file)
    }
  } else {
    videoPreview.value = null
  }
}

const onDeliverySelected = (offer: any) => {
  selectedDeliveryOffer.value = offer
  if (offer) {
    notify({ text: `Выбран тариф доставки: ${offer.tariff_name || 'Курьерская доставка'}`, type: 'info' })
  }
}

const submitOrder = async () => {
  loading.value = true
  try {
    if (!axios) {
      notify({ text: 'Ошибка: Axios не внедрён!', type: 'error' })
      return
    }

    // Проверяем, что если выбрана Яндекс.Доставка, то выбран тариф
    if (formData.deliveryMethod === 'yandex' && !selectedDeliveryOffer.value) {
      notify({ text: 'Пожалуйста, рассчитайте и выберите тариф доставки', type: 'warn' })
      loading.value = false
      return
    }

    // Подготавливаем данные заказа с информацией о доставке
    const orderFormData = {
      ...formData,
      deliveryInfo: selectedDeliveryOffer.value ? {
        offer: selectedDeliveryOffer.value,
        deliveryForm: deliveryCalculator.value?.deliveryForm
      } : null
    }

    const additionalInfo = JSON.stringify(orderFormData)
    console.log('additionalInfo:', additionalInfo)
    const orderData = {
      clientId: null, //  Получить client_id
      providerId: null, //  Получить provider_id из props.service или другим способом
      serviceId: props.serviceId,
    }
    console.log('orderData:', orderData)

    const response = await axios.post(
      '/api/orders/create?additionalInfo=' + encodeURIComponent(additionalInfo),
      {
        ...orderData,
      },
    )

    console.log('Заказ отправлен:', {
      serviceId: props.serviceId,
      ...formData,
    })
    const createdOrder = response.data
    console.log('Заказ:', createdOrder)
    await sender.sendSystemMessage(createdOrder.id, 'Заказ оформлен')
    notify({ text: 'Заказ отправлен', type: 'success' })
    router.push('/cabinet/services')
  } catch (error) {
    notify({ text: 'Ошибка:' + error, type: 'error' })
    console.error('Ошибка:', error)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.order-container {
  padding: 1rem;
}

.order-card {
  border-radius: 16px;
}

.order-title {
  color: var(--Text_Color, #00312d);
  font-family: Poppins;
  font-size: 2rem;
  font-weight: 400;
  overflow-wrap: break-word; /* разрешает перенос слов */
  word-wrap: break-word;
  white-space: normal;
}

.order-input {
  margin-bottom: 1rem;
  min-width: 10rem;
}

.order-upload-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(152, 227, 110, 1);
  border-radius: 16px;
  padding: 1rem;
  margin-bottom: 1rem;
}

.order-upload-text {
  color: var(--Text_Color, #00312d);
  font-family: Poppins;
  font-size: 1rem;
  text-align: center;
}

.order-info-card {
  background-color: var(--dl-color-default-tetriary);
  border-radius: 16px;
}

.order-info-row {
  display: flex;
  gap: 2rem;
  margin-bottom: 1rem;
}

.order-info-block {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  padding: 1rem;
  border-radius: 16px;
  background: var(--Tetriary, #eafde7);
}

.order-info-title {
  color: #000;
  text-align: center;
  font-size: 28px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.42px;
}

.order-info-value {
  color: #000;
  text-align: center;
  font-size: 32px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
}

.order-description {
  color: #000;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
  border-radius: 16px;
  background: var(--Tetriary, #eafde7);
}

.order-button {
  border-radius: 16px;
  background: var(--Button_Color, #3a7817);
  color: var(--Tetriary, #eafde7);
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 0.24px;
}

.checkbox-group {
  display: flex;
  flex-direction: column;
}

.order-checkbox {
  min-height: 2rem;
  color: var(--Text_Color, #00312d);
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}
</style>
