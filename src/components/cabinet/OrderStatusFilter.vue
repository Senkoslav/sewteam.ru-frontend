<template>
  <v-chip-group v-model="selectedChip" selected-class="chip-selected" class="chip-group">
    <v-chip
      v-for="option in chipOptions"
      :key="option.value"
      :value="option.value"
      class="chip"
      :color="getChipColor(option.value)"
      :variant="option.variant"
      :text-color="option.textColor"
      @click="handleChipClick(option.value)"
      :aria-current="selectedChip === option.value ? 'page' : undefined"
      :aria-label="`Фильтр по статусу: ${option.label}`"
    >
      {{ option.label }}
    </v-chip>
  </v-chip-group>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { chipOptions } from './constants'
import { OrderStatus } from './types'

const props = defineProps<{
  modelValue: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const selectedChip = computed({
  get: () => props.modelValue,
  set: (value: string) => emit('update:modelValue', value),
})

// Function to get the chip color based on its value
const getChipColor = (value: string) => {
  return value === OrderStatus.All ? 'primary' : 'green'
}

// Function to handle chip click
const handleChipClick = (chipValue: string) => {
  selectedChip.value = chipValue
}
</script>

<style scoped>
.chip-group {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.chip {
  border-radius: 4px;
  text-align: center;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}

.chip-selected {
  background-color: #eafde7;
}
</style>
