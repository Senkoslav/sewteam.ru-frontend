<template>
  <v-container class="py-16">
    <v-row>
      <v-col cols="12" class="py-0">
        <h2 class="how-header">Как работает наш сервис</h2>
      </v-col>
    </v-row>
    <v-row v-if="smAndUp">
      <v-col cols="12">
        <v-timeline density="compact" text-align="start" truncate-line="both" class="timeline-gap">
          <v-timeline-item
            v-for="(step, index) in steps"
            :key="index"
            :dot-color="index === activeStep ? '#3a7817' : '#EAFDE7'"
            size="large"
            class="step-item mb-4"
            fill-dot
            line-color="#00312D"
            @click="activeStep = index"
          >
            <template v-slot:icon>
              <span class="step-icon">{{ step.id }}</span>
            </template>
            <div class="step-content-wrapper">
              <v-row class="step-content">
                <v-col cols="auto" class="step-title" align-self="center">
                  {{ step.title }}
                </v-col>
                <v-col cols="auto" class="step-description" align-self="center">
                  {{ step.description }}
                </v-col>
              </v-row>
            </div>
          </v-timeline-item>
        </v-timeline>
      </v-col>
    </v-row>

    <HowItWorksMobile
      v-else
      v-for="(step, index) in steps"
      :key="index"
      :number="step.id"
      :title="step.title"
      :description="step.description"
      class="my-4"
    />
  </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useDisplay } from 'vuetify'
import HowItWorksMobile from '@/components/ui/HowItWorksMobile.vue'

const { smAndUp } = useDisplay()

interface Step {
  id: number
  title: string
  description: string
}

const steps = ref<Step[]>([
  {
    id: 1,
    title: 'Выбор услуги',
    description: 'Каталог с фиксированными ценами и сроками.',
  },
  {
    id: 2,
    title: 'Форма заказа',
    description: 'Укажите размер, цвет, адрес доставки.',
  },
  {
    id: 3,
    title: 'Расчет стоимости',
    description: 'Мгновенный расчет без скрытых доплат.',
  },
  {
    id: 4,
    title: 'Подтверждение',
    description: 'Исполнитель подтверждает заказ в течение 1 часа.',
  },
  {
    id: 5,
    title: 'Оплата',
    description: 'Резервирование средств на время выполнения.',
  },
  {
    id: 6,
    title: 'Отслеживание',
    description: 'Уведомления о каждом этапе в личном кабинете.',
  },
  {
    id: 7,
    title: 'Завершение',
    description: 'Оплата только после проверки качества.',
  },
])

const activeStep = ref(-1) // -1 means no step is initially active
</script>

<style scoped>
.how-header {
  color: var(--Main, #181b11);
  font-family: Poppins;
  font-size: 32px;
  font-weight: 400;
}

.how-title {
  color: #000;
  font-family: Poppins;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 0.3px;
}

.how-text {
  color: var(--Text_Color, #00312d);
  font-family: Poppins;
  font-size: 16px;
  font-weight: 400;
  letter-spacing: 0.24px;
}

.step-number {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #eafde7;
  font-family: Poppins;
  font-size: 24px;
  font-style: normal;
  font-weight: 700;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  background-color: #3a7817;
}

.step-content-wrapper {
  max-width: 900px;
  width: 100%;
}

.step-content {
  display: flex;
  flex-direction: row;
}

.step-title {
  font-family: Poppins;
  font-weight: 700;
  font-size: 18px;
}

.step-description {
  font-family: Poppins;
  font-size: 16px;
  color: var(--Text_Color, #00312d);
}

.step-icon {
  color: var(--Text_Color, #00312d);
  font-family: Poppins;
  font-size: 32px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 0.48px;
}

.step-item {
  justify-self: none;
  align-items: none;
  justify-content: none;
  width: 100%;
}

.timeline-gap {
  row-gap: 6px;
}

/* Медиазапрос для экранов меньше, чем sm (600px) */
@media (max-width: 960px) {
  .generation-container {
    height: 400px; /* Устанавливаем высоту для маленьких экранов */
  }
  .generation-card {
    width: 100%; /*Займем 90% ширины*/
  }
}
</style>
