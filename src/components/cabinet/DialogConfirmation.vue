<template>
  <v-dialog v-model="showDialog" persistent width="500">
    <v-card>
      <v-card-title style="white-space: normal; line-clamp: none">{{ title }}</v-card-title>
      <v-card-text>{{ text }}</v-card-text>
      <v-card-actions>
        <v-btn @click="onCancel">Отмена</v-btn>
        <v-spacer></v-spacer>
        <v-btn @click="onConfirm" :color="confirmColor">{{ confirmText }}</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps({
  modelValue: Boolean,
  title: String,
  text: String,
  confirmText: String,
  confirmColor: String,
})

const emit = defineEmits(['update:modelValue', 'confirm', 'cancel'])

const showDialog = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

const onConfirm = () => {
  emit('confirm')
  showDialog.value = false
}

const onCancel = () => {
  emit('cancel')
  showDialog.value = false
}
</script>
