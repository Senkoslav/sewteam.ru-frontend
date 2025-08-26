<template>
  <v-dialog
    :model-value="modelValue"
    width="auto"
    role="dialog"
    aria-modal="true"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <v-container class="dialog-header">
      <v-card class="dialog-mini" elevation="0">
        <v-card-title>
          <v-row justify="space-between" class="mb-4">
            <v-col cols="auto">
              <div class="dialog-mini__header mt-2">{{ title }}</div>
            </v-col>
            <v-col cols="auto">
              <v-btn
                icon="mdi:mdi-close"
                variant="text"
                @click="close"
                aria-label="Закрыть"
              ></v-btn>
            </v-col>
          </v-row>
        </v-card-title>
        <v-card-text class="dialog-mini__content">
          <slot></slot>
        </v-card-text>
      </v-card>
    </v-container>
  </v-dialog>
</template>

<script setup lang="ts">
interface Props {
  modelValue: boolean
  title: string
}

const props = defineProps<Props>()
const emit = defineEmits(['update:modelValue'])

const close = () => {
  emit('update:modelValue', false)
}
</script>

<style scoped>
.dialog-header {
  border-radius: 32px;
  background: #fff;
}

.dialog-mini {
  width: 100%;
}

.dialog-mini__header {
  color: var(--Main, #181b11);
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.36px;
  overflow-wrap: break-word; /* разрешает перенос слов */
  word-wrap: break-word;
  white-space: normal;
}

.dialog-mini__content {
  color: #181b11;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
  overflow-y: auto;
  max-height: 60vh; /* Adjust this value as needed, e.g., 50vh, 70vh */
  padding-right: 10px; /* Optional: Add some padding to prevent scrollbar from overlapping content */
}
</style>
