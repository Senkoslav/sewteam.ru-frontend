<template>
  <div v-if="userData?.role === 'SEAMSTRESS'">
    <ProfileContentSeamstress />
  </div>
  <div v-else-if="userData?.role === 'SELLER'">
    <ProfileContentSeller />
  </div>
  <div v-else>
    <ProfileContentClient />
  </div>
</template>

<script setup lang="ts">
import ProfileContentClient from '@/components/cabinet/ProfileContentClient.vue'
import ProfileContentSeamstress from '@/components/cabinet/ProfileContentSeamstress.vue'
import ProfileContentSeller from '@/components/cabinet/ProfileContentSeller.vue'
import { useStore } from '@/stores/store'
import { storeToRefs } from 'pinia'

const store = useStore()
const { userData } = storeToRefs(store)
</script>

<style scoped></style>
