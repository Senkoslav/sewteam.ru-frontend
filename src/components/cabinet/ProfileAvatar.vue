<!-- ProfileAvatar.vue (Аватар пользователя) -->

<template>
  <v-row align="center" justify="center" alignContent="center">
    <v-col cols="auto">
      <v-badge bordered color="success" offset-x="3" offset-y="28" dot>
        <v-avatar size="40">
          <img src="/face.svg" alt="Аватар" />
        </v-avatar>
      </v-badge>
    </v-col>
    <v-col cols="auto">
      <span class="avatar-text">{{ store.userName }}</span>
    </v-col>
  </v-row>
</template>

<script setup lang="ts">
import { useStore } from '@/stores/store'

const store = useStore()
</script>

<style scoped>
.avatar-text {
  color: #000;
  text-align: center;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}
</style>
