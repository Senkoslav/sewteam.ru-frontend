<template>
  <v-container>
    <component v-for="item in pageSections" :key="item.name" :is="item.component" :id="item.name.toLowerCase()" />
  </v-container>
</template>

<script setup lang="ts">
import { ref, defineAsyncComponent, markRaw } from 'vue'

const pageSections = ref([
  { name: 'SewingComponent', component: markRaw(defineAsyncComponent(() => import('@/components/main/SewingComponent.vue'))) },
  { name: 'PopularServices', component: markRaw(defineAsyncComponent(() => import('@/components/main/PopularServices.vue'))) },
  { name: 'ServiceStandards', component: markRaw(defineAsyncComponent(() => import('@/components/main/ServiceStandards.vue'))) },
  { name: 'GenerationSection', component: markRaw(defineAsyncComponent(() => import('@/components/main/GenerationSection.vue'))) },
  { name: 'HowItWorks', component: markRaw(defineAsyncComponent(() => import('@/components/main/HowItWorks.vue'))) },
  { name: 'DonateClothes', component: markRaw(defineAsyncComponent(() => import('@/components/main/DonateClothes.vue'))) },
  { name: 'AdvantagesCards', component: markRaw(defineAsyncComponent(() => import('@/components/main/AdvantagesCards.vue'))) },
  { name: 'AdditionalServices', component: markRaw(defineAsyncComponent(() => import('@/components/main/AdditionalServices.vue'))) },
  { name: 'ReviewsSection', component: markRaw(defineAsyncComponent(() => import('@/components/main/ReviewsSection.vue'))) },
  { name: 'QuestionsSection', component: markRaw(defineAsyncComponent(() => import('@/components/main/QuestionsSection.vue'))) },
])
</script>
