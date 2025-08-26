<template>
  <v-container class="buy-material-container">
    <v-row>
      <v-col cols="12" md="6">
        <v-card class="material-image-card" elevation="0">
          <div class="image-container">
            <v-img
              :src="images[0]"
              cover
              height="400"
              class="material-image"
              @click="openGallery"
              style="cursor: pointer"
            ></v-img>
            <div class="image-arrows">
              <v-btn
                icon="mdi:mdi-chevron-left"
                variant="elevated"
                size="x-large"
                class="arrow-button arrow-left"
              ></v-btn>
              <v-btn
                icon="mdi:mdi-chevron-right"
                variant="elevated"
                size="x-large"
                class="arrow-button arrow-right"
              ></v-btn>
            </div>
          </div>
        </v-card>
      </v-col>
      <v-col cols="12" md="6">
        <v-card class="material-info-card" elevation="0">
          <v-card-title class="material-name">Нитки шелковые</v-card-title>
          <v-card-text class="material-description">
            <p>
              Это натуральные швейные нитки, в основном используемые для выполнения отделочных работ
              и машинной вышивки.
            </p>
            <p>
              Из-за недостаточной прочности ассортимент шёлковых ниток в настоящее время достаточно
              ограничен, их заменяют химическими аналогами.
            </p>
            <p>
              По толщине натуральный шёлк разделяется на тонкий (№65), средний (№33) и утолщённый
              (№13, №18).
            </p>
          </v-card-text>
          <v-card-text>
            <v-list lines="one" class="characteristics-list">
              <template v-for="(characteristic, index) in characteristics" :key="index">
                <v-list-item class="characteristic-item">
                  <v-list-item-title class="characteristic-title-container">
                    <span class="characteristic-title pe-2">{{ characteristic.title }}</span>
                    <span class="characteristic-value">{{ characteristic.value }}</span>
                  </v-list-item-title>
                </v-list-item>
                <v-divider
                  thickness="1"
                  color="rgba(152, 227, 110, 1)"
                  class="border-opacity-100"
                ></v-divider>
              </template>
            </v-list>
          </v-card-text>
          <v-card-text class="price-card pt-4">
            <v-row align="baseline" class="d-flex justify-space-between">
              <v-col cols="auto" class="pt-0">
                <span class="price-label">Цена: </span>
                <span class="price-value">300 ₽</span>
              </v-col>
              <v-col cols="auto" class="pt-0">
                <span class="total-price-label">Общая стоимость: </span>
                <span class="total-price-value">{{ totalPrice }} ₽</span>
              </v-col>
            </v-row>
          </v-card-text>
          <v-card-actions class="d-flex align-center">
            <div class="d-flex align-center ps-2">
              <span class="quantity-text mr-2">Количество</span>
              <v-btn icon="mdi:mdi-minus" @click="decreaseQuantity"></v-btn>
              <VItemGroup density="compact" class="quantity-input">
                <v-text-field
                  v-model="quantity"
                  type="number"
                  variant="outlined"
                  color="primary"
                  hide-details
                  class="quantity-field"
                ></v-text-field>
              </VItemGroup>
              <v-btn icon="mdi:mdi-plus" @click="increaseQuantity"></v-btn>
            </div>
            <v-btn variant="text" size="large" class="buy-button ml-4" @click="openDialog">
              <span class="px-2 buy-button-text">Купить</span></v-btn
            >
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <v-dialog v-model="dialogVisible" width="auto">
      <v-card>
        <v-card-title>
          <v-row align="center">
            <v-col class="ps-5">
              <span>Оплата</span>
            </v-col>
            <v-col cols="4">
              <v-btn icon="mdi:mdi-close" @click="dialogVisible = false"></v-btn>
            </v-col>
          </v-row>
        </v-card-title>
        <v-card-text class="pt-0">
          <form class="payform-tbank" name="payform-tbank" onsubmit="pay(this); return false;">
            <input
              class="payform-tbank-row"
              type="hidden"
              name="terminalkey"
              value="1743088835161DEMO"
            />
            <input class="payform-tbank-row" type="hidden" name="frame" value="false" />
            <input class="payform-tbank-row" type="hidden" name="language" value="ru" />
            <input
              class="payform-tbank-row"
              type="text"
              placeholder="Сумма заказа"
              name="amount"
              required
              :value="totalPrice"
            />
            <input
              class="payform-tbank-row"
              type="hidden"
              placeholder="Номер заказа"
              name="order"
            />
            <input
              class="payform-tbank-row"
              type="text"
              placeholder="Описание заказа"
              name="description"
              value="Нитки шелковые"
            />
            <input
              class="payform-tbank-row"
              type="text"
              placeholder="ФИО плательщика"
              name="name"
              v-model="fullName"
            />
            <input
              class="payform-tbank-row"
              type="email"
              placeholder="E-mail"
              name="email"
              v-model="email"
            />
            <input
              class="payform-tbank-row"
              type="tel"
              placeholder="Контактный телефон"
              name="phone"
              v-model="phone"
            />
            <input class="payform-tbank-row" type="hidden" name="DATA" value="Number=1111111 | Phone=9099099090">
            <input class="payform-tbank-row payform-tbank-btn" type="submit" value="Оплатить" />
          </form>
        </v-card-text>
      </v-card>
    </v-dialog>
    <v-dialog v-model="galleryVisible" fullscreen scrollable>
      <GalleryView :images="images" @close="galleryVisible = false" />
    </v-dialog>
  </v-container>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useStore } from '@/stores/store'
import GalleryView from '@/components/gallery/GalleryView.vue'
import { VItemGroup } from 'vuetify/components'

const store = useStore()
const quantity = ref(1)
const basePrice = 300
const dialogVisible = ref(false)
const galleryVisible = ref(false)
const images = ref(['/image/black01.jpg', '/image/blue01.jpg', '/image/buttons01.jpg'])

const characteristics = ref([
  { title: 'Состав', value: '100% хлопок' },
  { title: 'Цвет', value: 'Белый' },
  { title: 'Количество', value: '1 упаковка / 10 шт.' },
])

const increaseQuantity = () => {
  quantity.value++
}

const decreaseQuantity = () => {
  if (quantity.value > 1) {
    quantity.value--
  }
}

const totalPrice = computed(() => {
  return quantity.value * basePrice
})

const openDialog = () => {
  dialogVisible.value = true
}

const fullName = computed({
  get: () => store.userName,
  set: (value) => store.setUserName(value === null ? '' : value),
})

const email = computed({
  get: () => store.userEmail,
  set: (value) => store.setUserEmail(value === null ? '' : value),
})

const phone = computed({
  get: () => store.userPhone,
  set: (value) => store.setUserPhone(value === null ? '' : value),
})

const openGallery = () => {
  galleryVisible.value = true
}
</script>

<style scoped>
.buy-material-container {
  padding: 2rem;
}

.material-image-card {
  border-radius: 16px;
  overflow: hidden;
  position: relative;
}

.material-image {
  background-color: rgba(174, 133, 133, 1);
}

.material-info-card {
  border-radius: 16px;
}

.material-name {
  color: var(--Main, #181b11);
  font-family: Poppins;
  font-size: 32px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.material-description {
  color: var(--Text_Color, #00312d);
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}

.material-price {
  color: var(--Text_Color, #00312d);
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 0.24px;
}

.material-price-value {
  color: var(--Text_Color, #00312d);
  font-size: 24px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: 0.36px;
}

.quantity-input {
  width: 80px;
  border-radius: 16px;
}

.quantity-field {
  text-align: center;
}

.buy-button {
  border-radius: 16px;
  background: var(--Button_Color, #3a7817);
}

.buy-button-text {
  color: var(--Tetriary, #eafde7);
  font-size: 16px;
  letter-spacing: 0.24px;
}

.quantity-text {
  color: #000;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px; /* 150% */
}

.characteristics-list {
  border: 0px solid rgba(152, 227, 110, 1);
  border-radius: 0px;
  padding: 0px;
  padding-inline: 0px;
}

/* Remove padding-inline from v-list-item */
.characteristics-list .v-list-item--density-default:not(.v-list-item--nav).v-list-item--one-line {
  padding-inline: 0px;
}

.characteristic-item {
  padding: 0px;
  padding-inline: 0px;
}

.characteristic-title-container {
  display: flex;
  justify-content: space-between;
  width: 100%;
  padding-inline: 0px;
}

.characteristic-title {
  color: var(--Text_Color, #00312d);
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 0.24px;
}

.characteristic-value {
  color: var(--Text_Color, #00312d);
  text-align: right;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
  overflow-wrap: break-word; /* разрешает перенос слов */
  word-wrap: break-word;
  white-space: normal;
}

.price-card {
  display: flex;
  gap: 2rem;
}

.price {
  display: flex;
  flex-direction: row;
}

.price-label {
  color: var(--Text_Color, #00312d);
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 0.24px;
}

.price-value {
  color: var(--Text_Color, #00312d);
  font-size: 24px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: 0.36px;
}

.total-price-label {
  color: var(--Text_Color, #00312d);
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 0.24px;
}

.total-price-value {
  color: var(--Text_Color, #00312d);
  font-size: 24px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: 0.36px;
}

.image-container {
  position: relative;
}

.image-arrows {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  transform: translateY(-50%);
  display: flex;
  justify-content: space-between;
  padding: 0 1rem;
}

.arrow-button {
  background-color: rgba(255, 255, 255, 0.5);
}
</style>

<style>
.payform-tbank {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  margin: 2px auto;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  max-width: 250px;
}
.payform-tbank-row {
  margin: 2px;
  border-radius: 4px;
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  -webkit-transition: 0.3s;
  -o-transition: 0.3s;
  transition: 0.3s;
  border: 1px solid #dfe3f3;
  padding: 15px;
  outline: none;
  background-color: #dfe3f3;
  font-size: 15px;
}
.payform-tbank-row:focus {
  background-color: #ffffff;
  border: 1px solid #616871;
  border-radius: 4px;
}
.payform-tbank-btn {
  background-color: #fbc520;
  border: 1px solid #fbc520;
  color: #3c2c0b;
}
.payform-tbank-btn:hover {
  background-color: #fab619;
  border: 1px solid #fab619;
}
</style>
