<template>
  <div class="pagination-container">
    <v-btn
      variant="text"
      :disabled="currentPage === 1"
      @click="goToFirstPage"
      :aria-label="`Перейти на первую страницу`"
      class="pagination-btn"
    >
      <v-icon size="small">{{ firstPageIcon }}</v-icon>
    </v-btn>
    <v-pagination
      v-model="currentPage"
      :length="length"
      :total-visible="totalVisible"
      rounded="circle"
      active-color="primary"
      class="v-pagination"
    >
      <template v-slot:prev="{ onClick, props: prevProps }">
        <v-btn
          v-bind="prevProps"
          variant="text"
          @click="onClick"
          :aria-label="`Перейти на предыдущую страницу`"
          :disabled="currentPage === 1"
          class="pagination-btn mt-1 pt-2"
        >
          <v-icon size="small">{{ prevPageIcon }}</v-icon>
        </v-btn>
      </template>
      <template v-slot:next="{ onClick, props: nextProps }">
        <v-btn
          v-bind="nextProps"
          variant="text"
          @click="onClick"
          :aria-label="`Перейти на следующую страницу`"
          :disabled="currentPage === length"
          class="pagination-btn mt-1 pt-2"
        >
          <v-icon size="small">{{ nextPageIcon }}</v-icon>
        </v-btn>
      </template>
    </v-pagination>
    <v-btn
      variant="text"
      :disabled="currentPage === length"
      @click="goToLastPage"
      :aria-label="`Перейти на последнюю страницу`"
      class="pagination-btn"
    >
      <v-icon size="small">{{ lastPageIcon }}</v-icon>
    </v-btn>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'

const props = defineProps({
  length: {
    type: Number,
    required: true,
    validator: (value: number) => value >= 0,
  },
  modelValue: {
    type: Number,
    required: true,
    validator: (value: number) => value >= 0,
  },
  firstPageIcon: {
    type: String,
    default: 'mdi:mdi-chevron-double-left',
  },
  prevPageIcon: {
    type: String,
    default: 'mdi:mdi-chevron-left',
  },
  nextPageIcon: {
    type: String,
    default: 'mdi:mdi-chevron-right',
  },
  lastPageIcon: {
    type: String,
    default: 'mdi:mdi-chevron-double-right',
  },
  totalVisible: {
    type: Number,
    default: 0,
  },
})

const emit = defineEmits(['update:modelValue'])

const currentPage = computed({
  get: () => props.modelValue,
  set: (value) => {
    if (value > props.length) {
      value = props.length
    }
    emit('update:modelValue', value)
  },
})

const totalVisible = computed(() => {
  if (props.totalVisible > 0) {
    return props.totalVisible
  }
  return window.innerWidth < 600 ? 3 : 7
})

const goToFirstPage = () => {
  currentPage.value = 1
}

const goToLastPage = () => {
  currentPage.value = props.length
}
</script>

<style scoped>
.v-pagination {
  padding: 4.8px;
  justify-content: center;
}
.pagination-container {
  display: flex;
  align-items: center;
  gap: 0px;
}
.pagination-btn {
  min-width: 20px;
  padding: 4px;
}
</style>
