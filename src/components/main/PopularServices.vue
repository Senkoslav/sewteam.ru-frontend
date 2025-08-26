<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <h2 class="popular-text pb-4">Популярные услуги</h2>
        <p class="popular-body">
          Находите проверенных швей рядом с вами! Быстрый и удобный онлайн-сервис для заказа услуг
          по подшиву и ремонту одежды. С нами вы экономите время и деньги, получая качественный
          результат.
        </p>
      </v-col>
    </v-row>
    <v-row class="cards-container">
      <v-col
        cols="12"
        sm="6"
        md="3"
        v-for="service in displayedServices"
        :key="service.title"
        class="card-col"
      >
        <v-card variant="text">
          <v-img cover :src="service.image" height="200px" class="card-img"></v-img>
          <v-card-title class="card-title">{{ service.title }}</v-card-title>
          <v-card-subtitle class="card-subtitle">{{ service.description }}</v-card-subtitle>
          <v-card-actions>
            <v-spacer></v-spacer>
            <span class="card-body">от {{ service.price }} ₽</span>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
    <v-row justify="center">
      <v-btn v-if="!showAll" variant="outlined" class="btn-show-all" @click="showAllServices()">
        <span class="mx-4">Показать все</span>
      </v-btn>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const showAll = ref(false)

const displayedServices = computed(() => {
  // Вычисляемое свойство, которое возвращает массив карточек для отображения
  return showAll.value ? services : services.slice(0, 4)
})

const showAllServices = () => {
  showAll.value = true
  console.log(`Click Button`)
}

const services = [
  {
    title: 'Пошив одежды по готовым лекалам',
    description: 'Фиксированная цена, срок 7 дней, гарантия качества.',
    price: 99,
    image: 'trousers02.jpg',
  },
  {
    title: 'Ремонт одежды (замена молний, подшив)',
    description: 'Стоимость от 300 руб., срок 3 дня, материалы включены.',
    price: 300,
    image: 'skirt01.jpg',
  },
  {
    title: 'Изготовление простых выкроек',
    description: 'Стандартные размеры, цена 500 руб., срок 2 дня.',
    price: 500,
    image: 'sleeve01.jpg',
  },
  {
    title: 'Стирка и химчистка',
    description: 'Фиксированный прайс, срок 1–2 дня.',
    price: 99,
    image: 'curtains01.jpg',
  },
  {
    title: 'Базовое брендирование (нанесение лого)',
    description: 'От 200 руб. за штуку, срок 5 дней.',
    price: 200,
    image: 'curtains01.jpg',
  },
  {
    title: 'Продажа тканей метражом',
    description: 'Фиксированная цена за метр, доставка за 1–3 дня.',
    price: 99,
    image: 'curtains01.jpg',
  },
  {
    title: 'Продажа фурнитуры (пуговицы, молнии)',
    description: 'Готовые наборы, цена от 100 руб., мгновенная выдача.',
    price: 100,
    image: 'curtains01.jpg',
  },
]
</script>

<style scoped>
.cards-container {
  display: flex;
  flex-wrap: nowrap;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch; /* Для плавного скролла на iOS */
  scrollbar-width: none; /* Скрыть полосу прокрутки для Firefox */
}

.cards-container::-webkit-scrollbar {
  display: none; /* Скрыть полосу прокрутки для Chrome, Safari и Edge */
}

.card-col {
  flex: 0 0 auto; /* Запрещаем элементам flex-grow и flex-shrink, и определяем базовый размер auto */
  width: 250px; /* Фиксированная ширина для каждой карточки */
  margin-right: 16px;
}

/* Для экранов больше, чем sm */
@media (min-width: 600px) {
  .cards-container {
    flex-wrap: wrap; /* Разрешаем перенос строк */
    overflow-x: hidden; /* Скрываем полосу прокрутки */
  }
  .card-col {
    margin-right: 0px;
  }
}

.card-col:last-child {
  margin-right: 0px;
}

/* Старые стили */
.popular-text {
  color: var(--Text_Color, #00312d);
  font-family: Poppins;
  font-size: 32px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.popular-body {
  color: var(--Text_Color, #00312d);
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
  max-width: 620px;
}

.card-img {
  border-radius: 16px;
}

.card-title {
  color: var(--Text_Color, #00312d);
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 0.24px;
  white-space: normal;
}

.card-subtitle {
  color: rgba(0, 49, 45, 0.5);
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
  white-space: normal;
}

.card-body {
  color: var(--Text_Color, #00312d);
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 0.24px;
  white-space: normal;
}

.btn-show-all {
  border-radius: 16px;
  border: 1px solid var(--Button_Color, #3a7817);
  text-transform: none !important;
  color: var(--Button_Color, #3a7817);
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 0.24px;
}
</style>
