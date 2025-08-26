<template>
  <v-container class="full-screen-menu">
    <v-row justify="space-between" class="close-row">
      <v-col cols="auto">
      </v-col>
      <v-col cols="auto">
        <v-btn variant="plain" class="close-button" @click="closeMenu">
          <v-img src="/close.svg" alt="Закрыть" class="close-image" />
        </v-btn>
      </v-col>
    </v-row>
    <v-list class="menu-list">
      <v-list-item
        v-for="(item, index) in navigationItems"
        :key="index"
        :value="item.title"
        @click="onMenuItemClick(item)"
        :active="route.path === item.route"
        active-color="primary"
      >
        <v-list-item-title class="menu-item">{{ item.title }}</v-list-item-title>
      </v-list-item>
    </v-list>
  </v-container>
</template>

<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router';
import type { NavItem } from '@/config/navigation';
import { useStore } from '@/stores/store';
import { storeToRefs } from 'pinia';

const router = useRouter()
const route = useRoute()
const store = useStore()
const { navigationItems } = storeToRefs(store)

const onMenuItemClick = (item: NavItem) => {
  console.log(`Clicked on ${item.title}`)
  router.push(item.route) // Переход на соответствующий route
  closeMenu()
}

const emit = defineEmits(['close-dialog'])

const closeMenu = () => {
  emit('close-dialog')
}
</script>

<style scoped>
.full-screen-menu {
  width: 100vw;
  height: 100vh;
  background-color: #fff;
  padding: 20px;
  display: flex;
  flex-direction: column;
}

.menu-list {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}

.close-button {
  margin: 0;
}

.close-image {
  margin: 0;
  width: 24px;
  height: 24px;
}

.close-row {
flex: 0 1 auto;
}

.menu-item {
  font-size: 16px;
  color: #333;
}

.v-list-item--active .menu-item {
  font-family: Manrope;
  font-size: 18px;
  font-style: bold;
  font-weight: 900;
}
</style>
