<script setup lang="ts">
import { useLogout } from '@/composables/useLogout'

/**
 * Объявляет пользовательское событие `showError`, которое компонент может генерировать.
 *  Хотя в данном случае оно не используется, его объявление здесь устраняет предупреждение Vue
 * о "посторонних" слушателях событий, которые не могут быть унаследованы.
 */
const emit = defineEmits(['showError'])

/**
 * Компонуемый объект для выполнения выхода пользователя.
 * Содержит функцию `logout` и флаг `isLoading`.
 */
const { logout, isLoading } = useLogout()
</script>

<template>
  <v-container class="pa-16">
    <v-btn variant="text" class="btn-logout" @click.prevent="logout()">
      <span class="px-2 btn-text">Выход</span>
    </v-btn>
    <div v-if="isLoading">
      <v-progress-circular indeterminate color="primary" />
      <span class="px-2">Выполняется выход...</span>
    </div>
  </v-container>
</template>

<style scoped>
.btn-logout {
  text-transform: none !important;
  border-radius: 16px;
  background: var(--Button_Color, #3a7817);
}

.btn-text {
  color: var(--Tetriary, #eafde7);
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  line-height: normal;
  letter-spacing: 0.24px;
}
</style>
