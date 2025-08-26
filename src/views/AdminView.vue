<template>
  <v-container>
    <v-snackbar v-model="snackbar" :color="snackbarColor" timeout="3000">
      {{ snackbarText }}
      <template #actions>
        <v-btn color="white" variant="text" @click="snackbar = false"> Закрыть </v-btn>
      </template>
    </v-snackbar>

    <h1 class="mb-4">Панель администратора</h1>

    <v-card>
      <v-card-title>Управление навигацией</v-card-title>
      <v-card-text>
        <p class="mb-4">
          Вы сможете изменять названия пунктов меню, включать/отключать и менять порядок.
        </p>

        <VueDraggableNext
          v-model="adminNavItems"
          item-key="route"
          tag="v-list"
          handle=".drag-handle"
          ghost-class="ghost"
        >
          <div
            v-for="item in adminNavItems"
            :key="item.id"
            :class="{ 'item-disabled': !item.enabled }"
          >
            <v-row align="center" no-gutters class="py-1">
              <v-col cols="auto" class="pr-2">
                <v-icon class="drag-handle">mdi:mdi-drag-horizontal</v-icon>
              </v-col>
              <v-col>
                <v-text-field
                  v-model="item.title"
                  label="Название пункта"
                  variant="outlined"
                  density="compact"
                  hide-details
                ></v-text-field>
              </v-col>
              <v-col class="px-2">
                <!-- Поле "Маршрут" теперь отображается как текст для лучшего UX -->
                <div class="route-display text-medium-emphasis">
                  <span class="text-caption">Маршрут:</span>
                  <span class="ml-1 font-weight-medium">{{ item.route }}</span>
                </div>
              </v-col>
              <v-col cols="auto" class="px-2">
                <v-switch
                  v-model="item.enabled"
                  :label="item.enabled ? 'Включено' : 'Выключено'"
                  color="primary"
                  hide-details
                ></v-switch>
              </v-col>
              <v-col cols="auto" class="d-flex align-center">
                <v-icon
                  v-if="hasUnsavedChanges(item)"
                  icon="mdi:mdi-circle-small"
                  color="warning"
                  class="mr-1"
                ></v-icon>
                <v-btn
                  color="primary"
                  variant="tonal"
                  :loading="isItemSaving(item.route)"
                  :disabled="isAnyItemSaving || !hasUnsavedChanges(item)"
                  @click="saveItem(item)"
                  >Сохранить</v-btn
                >
              </v-col>
            </v-row>
            <v-divider class="my-2"></v-divider>
          </div>
        </VueDraggableNext>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn
          color="primary"
          variant="flat"
          :loading="isOrderSaving"
          :disabled="!isOrderChanged"
          @click="saveOrder"
          >Сохранить порядок</v-btn
        >
      </v-card-actions>
    </v-card>
  </v-container>
</template>

<script setup lang="ts">
/**
 * @file Компонент панели администратора для управления навигацией.
 */

import { VueDraggableNext } from 'vue-draggable-next'
import { useNotifications } from '@/composables/useNotifications'
import { useAdminNavigation } from '@/composables/useAdminNavigation'

const { snackbar, snackbarText, snackbarColor } = useNotifications()

const {
  adminNavItems,
  isOrderChanged,
  isOrderSaving,
  isItemSaving,
  isAnyItemSaving,
  hasUnsavedChanges,
  saveItem,
  saveOrder,
} = useAdminNavigation()
</script>

<style scoped>
.item-disabled {
  opacity: 0.5;
}

.drag-handle {
  cursor: move;
}

.ghost {
  opacity: 0.5;
  background: #c8ebfb;
}

.v-list {
  padding: 0;
}

.route-display {
  padding: 8px 12px;
  border: 1px solid transparent; /* для сохранения высоты */
  border-radius: 4px;
  min-height: 40px; /* соответствует v-text-field density="compact" */
}
</style>
