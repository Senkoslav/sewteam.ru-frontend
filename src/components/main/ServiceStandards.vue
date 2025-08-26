<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <h2 class="standard-header">Стандарты услуг</h2>
      </v-col>
    </v-row>
    <v-row class="standards-row">
      <v-col cols="12" sm="6" md="4" v-for="standard in standards" :key="standard.title">
        <v-card class="standard-card ma-2" variant="flat">
          <v-card-item>
            <div class="standard-container">
              <v-img :src="standard.icon" class="standard-img" />
            </div>
            <v-card-title class="standard-title py-4">{{ standard.title }}</v-card-title>
            <v-card-subtitle class="standard-subtitle">{{ standard.description }}</v-card-subtitle>
          </v-card-item>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
const standards = [
  {
    title: 'Фиксированная цена',
    description: 'Никаких скрытых платежей. Цена известна заранее.',
    icon: '/education01.svg',
  },
  {
    title: 'Гарантированный срок',
    description: 'Если опоздаем — вернем 20% стоимости.',
    icon: '/quality01.svg',
  },
  {
    title: 'Проверенное качество',
    description: 'Все материалы сертифицированы, брак — бесплатный ремонт.',
    icon: '/feedback01.svg',
  },
]
</script>

<style scoped>
.standard-card {
  border-radius: 16px;
  background: var(--Tetriary, #eafde7);
}

.standard-header {
  color: var(--Text_Color, #00312d);
  font-family: Poppins;
  font-size: 32px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.standard-title {
  color: var(--Text_Color, #00312d);
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 0.24px;
  white-space: normal;
}

.standard-subtitle {
  color: var(--Text_Color, #00312d);
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
  white-space: normal;
}

/* Класс для центрирования на мобильных экранах */
.center-on-mobile {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.v-img {
  width: 80px; /*Добавляем width для больших экранов*/
  height: auto; /* Добавим сохранение пропорций*/
}

.standards-row {
  padding-left: 16px;
  padding-right: 16px;
}

/* Медиазапрос для экранов меньше, чем sm (600px) */
@media (max-width: 599px) {
  .standards-row {
    padding-left: 0px;
    padding-right: 0px;
  }
  .standard-card {
    /* Применяем класс центрирования */
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 16px; /*Добавим немного внутреннего отступа, чтобы контент не прилегал к краям */
  }

  .standard-title {
    text-align: center;
  }

  .standard-subtitle {
    text-align: center;
  }

  .v-img {
    margin-bottom: 16px;
    max-width: 80px;
  }

  .v-card-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .standard-container {
    width: 100%; /*Устанавливаем ширину контейнера 100%*/
    display: flex;
    justify-content: center; /*Выравнивание по центру*/
  }
}
</style>
