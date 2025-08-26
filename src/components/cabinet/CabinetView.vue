<template>
  <v-container fluid class="cabinet-container pa-0">
    <v-row>
      <v-col cols="auto" class="ma-0 pa-0">
        <SidebarMenu />
      </v-col>
      <v-col>
        <router-view />
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import SidebarMenu from './SidebarMenu.vue'
</script>

<style scoped>
.cabinet-container {
  background-color: #fef7ff;
}

.main-content {
  padding: 20px 44px 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  background-color: #fef7ff;
}

.cabinet-title {
  color: var(--Text_Color, #00312d);
  font-size: 28px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.42px;
}
</style>
