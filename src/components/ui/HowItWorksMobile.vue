<template>
  <v-card class="how-card" elevation="0">
    <v-row class="justify-center">
      <v-col cols="auto">
        <v-card
          class="d-flex align-center justify-center how-number-card"
          elevation="0"
          height="100"
          width="127"
        >
          <span class="how-number-text">{{ number }}</span>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="justify-center">
      <v-col cols="auto" class="text-center">
        <div class="how-title">{{ title }}</div>
      </v-col>
    </v-row>

    <v-row class="align-center justify-center">
      <v-col cols="auto" class="text-center">
        <div class="how-text">{{ description }}</div>
      </v-col>
    </v-row>
  </v-card>
</template>

<script setup lang="ts">
interface Props {
  number: string | number
  title: string
  description: string
}

const props = defineProps<Props>()
</script>

<style scoped>
.how-card {
  display: flex;
  padding: 16px;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  align-self: stretch;
  border-radius: 16px;
  border: 2px solid var(--Tetriary, #eafde7);
}

.how-number-card {
  border-radius: 6px;
  background: var(--Tetriary, #eafde7);
}

.how-number-text {
  color: var(--Text_Color, #00312d);
  font-family: Manrope;
  font-size: 66px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 0.99px;
}

.how-title {
  color: var(--Text_Color, #00312d);
  text-align: center;
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 0.24px;
}

.how-text {
  color: var(--Text_Color, #00312d);
  text-align: center;
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}
</style>
