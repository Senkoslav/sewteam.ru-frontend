<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <h2 class="common-title mb-8">Требования к каждой услуге</h2>
        <v-row>
          <v-col
            cols="12"
            md="4"
            v-for="(step, index) in steps"
            :key="index"
            class="d-flex"
          >
            <v-container class="standards-common-container">
              <v-row align="center" class="ma-0">
                <v-col cols="auto">
                  <div class="standards-common-icon-container">
                    <span class="step-icon">{{ index + 1 }}</span>
                  </div>
                </v-col>
                <v-col>
                  <h3 class="common-text mb-2">{{ step.title }}</h3>
                  <p class="common-body">{{ step.description }}</p>
                </v-col>
              </v-row>
            </v-container>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
const steps = [
  {
    title: 'Перед началом работы',
    description:
      'Швея осматривает вещь на предмет дефектов и согласовывает с клиентом (если нужно).',
  },
  {
    title: 'В процессе работы',
    description: 'Швея соблюдает технологию пошива, обеспечивает аккуратность и качество работы',
  },
  {
    title: 'После завершения работы',
    description: 'Швея убирает все нитки, разглаживает изделие и готовит к передаче клиенту.',
  },
]
</script>

<style scoped>
.standards-common-container {
  display: flex;
  border-radius: 16px;
  border: 2px solid var(--Tetriary, #eafde7);
  padding: 1rem;
}

.standards-common-icon-container {
  display: flex;
  width: 127.091px;
  height: 99.857px;
  padding: 0px 10px;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 10px;
  aspect-ratio: 127.09/99.86;
  border-radius: 6px;
  background: var(--Tetriary, #eafde7);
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

.common-title {
  color: var(--Text_Color, #00312d);
  font-family: Poppins;
  font-size: 32px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.common-text {
  color: var(--Text_Color, #00312d);
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 0.24px;
}

.common-body {
  color: var(--Text_Color, #00312d);
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}
</style>
