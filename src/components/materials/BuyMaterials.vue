<script setup lang="ts">
import { ref, computed } from 'vue'
import { notify } from '@kyvg/vue3-notification'
import { useRouter } from 'vue-router'
import { type Material } from '@/types/material'

const router = useRouter()

const materials = ref<Material[]>([
  {
    id: 1,
    name: 'Ткань Хлопок',
    description: '100% хлопок, белый',
    price: 500,
    image: '/image/white01.jpg',
    category: 'Ткани',
  },
  {
    id: 2,
    name: 'Нитки шелковые',
    description: '100% шелк, черный',
    price: 200,
    image: '/image/black01.jpg',
    category: 'Нитки',
  },
  {
    id: 3,
    name: 'Ткань Лен',
    description: '100% лен, серый',
    price: 600,
    image: '/image/linen01.jpg',
    category: 'Ткани',
  },
  {
    id: 4,
    name: 'Нитки хлопковые',
    description: '100% хлопок, синий',
    price: 150,
    image: '/image/blue01.jpg',
    category: 'Нитки',
  },
  {
    id: 5,
    name: 'Фурнитура',
    description: 'Пуговицы, набор',
    price: 300,
    image: '/image/buttons01.jpg',
    category: 'Фурнитура',
  },
  {
    id: 6,
    name: 'Ткань Шерсть',
    description: '100% шерсть, коричневый',
    price: 700,
    image: '/image/wool01.jpg',
    category: 'Ткани',
  },
  {
    id: 7,
    name: 'Молния',
    description: 'Металлическая молния, 20 см',
    price: 100,
    image: '/image/zipper01.jpg',
    category: 'Фурнитура',
  },
  {
    id: 8,
    name: 'Ткань Вельвет',
    description: '100% вельвет, зеленый',
    price: 800,
    image: '/image/velvet01.jpg',
    category: 'Ткани',
  },
  {
    id: 9,
    name: 'Нитки синтетические',
    description: '100% синтетика, красный',
    price: 10,
    image: '/image/red01.jpg',
    category: 'Нитки',
  },
])

const search = ref('')
const selectedCategory = ref('Все')
const page = ref(1)
const itemsPerPage = 8

const categories = computed(() => {
  return ['Все', ...new Set(materials.value.map((m) => m.category))]
})

const filteredMaterials = computed(() => {
  console.log('filteredMaterials')
  return materials.value.filter((material) => {
    const searchMatch = material.name.toLowerCase().includes(search.value.toLowerCase())
    const categoryMatch =
      selectedCategory.value === 'Все' || material.category === selectedCategory.value
    return searchMatch && categoryMatch
  })
})

const paginatedMaterials = computed(() => {
  console.log('paginatedMaterials')
  const start = (page.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return filteredMaterials.value.slice(start, end)
})

const pageCount = computed(() => {
  console.log('pageCount')
  return Math.ceil(filteredMaterials.value.length / itemsPerPage)
})

const findMaterials = () => {
  page.value = 1
}

const updatePage = (newPage: number) => {
  page.value = newPage
}

const onClickButton = () => {
  console.log(`Click`)
  router.push('/under-construction')
}

const onClickButtonDetail = (material: Material) => {
  console.log(`Click`)
  router.push('/buy-material/' + material.id)
}
</script>

<template>
  <v-container class="buy-materials-section">
    <v-row>
      <v-col cols="12">
        <h2 class="materials-title mb-4">Купить материалы</h2>
        <p class="materials-text mb-4">Здесь вы можете приобрести материалы для шитья</p>
      </v-col>
    </v-row>

    <v-row class="mb-4" text-align="center">
      <v-col cols="12" md="6">
        <v-text-field
          v-model="search"
          label="Введите название материала"
          variant="outlined"
          prepend-inner-icon="mdi:mdi-magnify"
          clearable
          color="primary"
        ></v-text-field>
      </v-col>
      <v-col cols="12" md="2">
        <v-btn color="primary" class="find-button" @click="findMaterials"
          ><span class="btn-text">Найти</span></v-btn
        >
      </v-col>
      <v-col cols="12" md="4">
        <v-select
          v-model="selectedCategory"
          :items="categories"
          label="Выбрать категорию"
          variant="outlined"
          color="primary"
        ></v-select>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12">
        <span class="materials-text">{{
          selectedCategory === 'Все' ? 'Все материалы' : selectedCategory
        }}</span>
      </v-col>
    </v-row>

    <v-row class="mt-4" justify="start">
      <v-col
        v-for="material in paginatedMaterials"
        :key="material.id"
        cols="12"
        sm="6"
        md="4"
        lg="3"
      >
        <v-card variant="text" class="material-card"
                @click="onClickButtonDetail(material)">
          <v-img :src="material.image" cover height="302" class="material-image"></v-img>
          <v-card-text>
            <div class="material-info">
              <span class="card-title">{{ material.name }}</span>
              <span class="card-text">{{ material.description }}</span>
            </div>
            <div class="price-and-buy">
              <span class="card-price">{{ material.price }} ₽</span>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row v-if="pageCount > 1" justify="center" class="mt-4">
      <v-col cols="auto">
        <v-pagination
          :key="pageCount"
          v-model="page"
          :length="pageCount"
          :total-visible="7"
          @update:model-value="updatePage"
          active-color="primary"
          color="primary"
        ></v-pagination>
      </v-col>
    </v-row>

    <v-row>
      <v-sheet class="quest-box pa-6 mt-8">
        <v-container class="px-0 mx-0">
          <v-row>
            <v-col cols="12" lg="1"></v-col>
            <v-col cols="12" lg="7">
              <h2 class="quest-header mb-4">Стать поставщиком</h2>
              <p class="quest-text pb-6">
                Разнообразный и богатый опыт говорит нам, что выбранный нами инновационный путь
                позволяет выполнить важные задания по разработке поэтапного и последовательного
                развития общества.
              </p>
              <v-row flex>
                <v-col cols="auto">
                  <v-btn color="primary" size="large" class="buy-btn" @click="onClickButton()">
                    <span class="quest-btn-text ma-1 pa-1">Подробнее</span>
                  </v-btn>
                </v-col>
              </v-row>
            </v-col>
          </v-row>
        </v-container>
      </v-sheet>
    </v-row>
  </v-container>
</template>

<style scoped>
.buy-materials-section {
  padding: 2rem;
}

.material-card {
  border-radius: 16px;
  overflow: hidden;
  transition: transform 0.3s ease;
}

.material-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.material-image {
  background-color: rgba(174, 133, 133, 1);
}

.material-info {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.find-button {
  display: flex;
  width: 114.303px;
  min-height: 50px;
  height: 72%;
  padding: 10px 24px;
  justify-content: center;
  align-items: center;
  gap: 10px;
  border-radius: 16px;
}

.materials-title {
  color: var(--Main, #181b11);
  font-family: Poppins;
  font-size: 32px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.materials-text {
  color: #181b11;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}

.card-title {
  color: var(--Text_Color, #00312d);
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 0.24px;
}

.card-text {
  color: rgba(0, 49, 45, 0.5);
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}

.card-price {
  color: var(--Text_Color, #00312d);
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 0.24px;
  flex-grow: 1;
}

.buy-btn {
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 0.24px;
  margin-left: auto;
  gap: 10px;
  border-radius: 16px;
}

.btn-text {
  color: var(--Tetriary, #eafde7);
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 0.24px;
}

.price-and-buy {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 10px;
}

.quest-box {
  border-radius: 16px;
  background: var(--Tetriary, #eafde7);
}

.quest-header {
  color: var(--Text_Color, #00312d);
  font-family: Poppins;
  font-size: 32px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.quest-text {
  color: var(--Text_Color, #00312d);
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}

.quest-btn-text {
  color: var(--Tetriary, #eafde7);
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: 0.24px;
  white-space: normal;
}
</style>
