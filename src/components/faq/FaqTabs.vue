<template>
  <v-container class="faq-tabs-container pb-8">
    <v-tabs v-model="activeTab" class="faq-tabs" color="#3A7817">
      <v-tab v-for="tab in tabs" :key="tab.id" :value="tab.id" class="faq-tab">
        {{ tab.title }}
      </v-tab>
    </v-tabs>

    <v-window v-model="activeTab">
      <v-window-item v-for="tab in tabs" :key="tab.id" :value="tab.id">
        <v-expansion-panels>
          <v-expansion-panel v-for="qa in tab.qas" :key="qa.id" class="faq-subtopic">
            <v-expansion-panel-title class="faq-subtopic-title">
              {{ qa.question }}
            </v-expansion-panel-title>
            <v-expansion-panel-text class="faq-subtopic-content">
              <p>{{ qa.answer }}</p>
            </v-expansion-panel-text>
          </v-expansion-panel>
        </v-expansion-panels>
      </v-window-item>
    </v-window>
  </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface QA {
  id: number
  question: string
  answer: string
}

interface Tab {
  id: number
  title: string
  qas: QA[]
}

const tabs = ref<Tab[]>([
  {
    id: 0,
    title: 'Принципы работы',
    qas: [
      {
        id: 0,
        question: 'Каковы основные принципы работы вашего сервиса?',
        answer:
          'Мы стремимся предоставить нашим клиентам высококачественные услуги пошива, основываясь на индивидуальном подходе. Наши мастера используют только лучшие материалы и современные технологии, чтобы гарантировать идеальную посадку и долговечность изделий. Мы ценим ваше время и обеспечиваем прозрачность на каждом этапе работы.',
      },
    ],
  },
  {
    id: 1,
    title: 'Оформление заказа',
    qas: [
      {
        id: 0,
        question: 'Как я могу оформить заказ на пошив?',
        answer:
          'Оформить заказ можно через наш сайт, заполнив специальную форму. Вам нужно указать тип изделия, размеры, предпочтения по материалам и любые дополнительные пожелания. После этого наш менеджер свяжется с вами для подтверждения заказа и уточнения деталей.',
      },
      {
        id: 1,
        question: 'Нужно ли мне предоставлять свои размеры?',
        answer:
          'Да, для того чтобы изделие идеально подошло, нам необходимы ваши размеры. Вы можете воспользоваться нашей таблицей размеров или заказать услугу снятия мерок у нашего специалиста.',
      },
    ],
  },
  {
    id: 2,
    title: 'Защита сделок',
    qas: [
      {
        id: 0,
        question: 'Как вы защищаете мои данные и финансовую информацию?',
        answer:
          'Мы принимаем безопасность наших клиентов очень серьезно. Все транзакции проходят через защищенные каналы, а ваши личные данные шифруются и не передаются третьим лицам. Мы соблюдаем все необходимые меры для защиты вашей информации.',
      },
      {
        id: 1,
        question: 'Есть ли у вас гарантия на выполненные заказы?',
        answer:
          'Да, мы предоставляем гарантию на все наши изделия. Если вы обнаружите дефекты в работе, мы готовы предложить бесплатный ремонт или возврат средств в соответствии с нашими условиями.',
      },
    ],
  },
  {
    id: 3,
    title: 'Как подать претензию',
    qas: [
      {
        id: 0,
        question: 'Как я могу подать претензию на выполненное изделие?',
        answer:
          'Если у вас возникли проблемы с заказом, пожалуйста, свяжитесь с нашей службой поддержки через контактную форму на сайте или по телефону. Опишите вашу проблему, и мы постараемся решить её в кратчайшие сроки.',
      },
      {
        id: 1,
        question: 'Каковы сроки рассмотрения претензий?',
        answer:
          'Мы рассматриваем все претензии в течение 5 рабочих дней. После получения вашей заявки мы свяжемся с вами для уточнения деталей и предложим возможные решения.',
      },
    ],
  },
])

const activeTab = ref(0)
</script>

<style scoped>
.faq-tabs-container {
  width: 100%;
  padding: 0 10px;
}

.faq-tabs {
  color: #181b11;
  text-align: center;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}

.faq-tab {
  color: rgba(0, 49, 45, 0.699999988079071);
}

.faq-tab--active {
  color: rgba(24, 27, 17, 1);
}

.faq-subtopic {
  border: 1px solid rgba(154, 165, 182, 1);
  border-radius: 10px;
}

.faq-subtopic-title {
  color: var(--Text_color, #282828);
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 0.24px;
}

.faq-subtopic-content {
  color: var(--Text_color, #282828);
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}
</style>
