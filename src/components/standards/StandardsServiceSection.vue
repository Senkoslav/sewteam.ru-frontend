<template>
  <v-container>
    <v-container class="standards-service-container">
      <v-row justify="center">
        <v-col cols="12">
          <h2 class="standards-service-title mb-8">Общие положения</h2>
          <v-row justify="center" class="standards-service-cards">
            <v-col cols="12" md="2" sm="4" v-for="(card, index) in cards" :key="index">
              <v-card class="standards-service-card pa-4">
                <div>
                  <v-img :src="card.image" :alt="card.title" width="100%" height="80px"></v-img>
                  <h3 class="standards-service-card-title mt-4 mb-2">{{ card.title }}</h3>
                  <p class="standards-service-card-text">{{ card.text }}</p>
                </div>
              </v-card>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </v-container>
  </v-container>
</template>

<script setup lang="ts">
const cards = [
  {
    title: 'Качество',
    text: 'Все работы выполняются аккуратно, швы ровные, нитки подобраны в тон, припуски обработаны',
    image: '/standards/websitequalityiconsvgco4283-dbq7.svg',
  },
  {
    title: 'Сроки',
    text: 'Выполнение заказа в оговоренные сроки (например 1-3 дня)',
    image: '/standards/timezonemapiconsvgco4283-1tx2.svg',
  },
  {
    title: 'Материалы',
    text: 'Используются качественные нитки и иголки, соблюдаются рекомендации по материалам',
    image: '/standards/topqualityiconsvgco4283-n8od.svg',
  },
  {
    title: 'Чистота',
    text: 'Изделие возвращается клиенту в чистом и опрятном виде.',
    image: '/standards/cleanwatericonsvgco4283-5noa.svg',
  },
]
</script>

<style scoped>
.standards-service-container {
  padding: 1rem 0rem;
}

.standards-service-title {
  color: var(--Text_Color, #00312d);
  font-family: Poppins;
  font-size: 32px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.standards-service-cards {
  gap: 2rem;
}

.standards-service-card {
  background-color: var(--Tetriary, #eafde7);
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
}

.standards-service-image {
  width: 52px;
  height: 70px;
}

.standards-service-card-title {
  color: var(--Text_Color, #00312d);
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 0.24px;
  text-align: center;
}

.standards-service-card-text {
  color: var(--Text_Color, #00312d);
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.21px;
  text-align: center;
}
</style>
