<template>
  <v-container style="max-height: 300px" fluid>
    <v-row justify="center">
      <v-menu min-width="200px" rounded>
        <template v-slot:activator="{ props }">
          <v-btn icon v-bind="props">
            <v-avatar :color="avatarColor" size="large">
              <span class="avatar-text" v-if="isAuthenticated">{{ user.initials }}</span>
              <span class="avatar-text" v-else>Вход</span>
            </v-avatar>
          </v-btn>
        </template>

        <v-card v-if="isAuthenticated">
          <v-card-text>
            <div class="mx-auto text-center">
              <v-avatar :color="avatarColor">
                <span class="text-h6">{{ user.initials }}</span>
              </v-avatar>
              <h3>{{ user.fullName }}</h3>
              <p class="text-caption mt-1">
                {{ user.email }}
              </p>
              <v-divider class="my-3"></v-divider>

              <v-btn
                v-for="item in loginButtons"
                :key="item.title"
                variant="text"
                class="nav-button login-button"
                @click="onLoginButtonClick(item.route)"
              >
                {{ item.title }}
              </v-btn>

              <div v-if="userData?.role === 'ADMIN'">
                <v-divider class="my-3"></v-divider>
                <v-btn variant="text" rounded @click="onClickButtonAdminPanel()"> Админ-панель </v-btn>
              </div>

              <v-divider class="my-3"></v-divider>
              <v-btn variant="text" rounded @click="onClickButtonProfile()"> Профиль </v-btn>
              <v-btn variant="text" rounded @click="onClickButtonСabinet()"> Личный кабинет </v-btn>
              <v-btn variant="text" rounded @click="onClickButtonLogout()"> Выйти </v-btn>
            </div>
          </v-card-text>
        </v-card>
        <v-card v-else>
          <v-card-text>
            <div class="mx-auto text-center">
              <v-btn variant="text" rounded @click="onClickButtonLogin('/login-clients')">
                Войти
              </v-btn>
              <v-divider class="my-3"></v-divider>
              <v-btn variant="text" rounded @click="onClickButtonLogin('/login-seamstresses')">
                Вход для швей
              </v-btn>
              <v-btn variant="text" rounded @click="onClickButtonLogin('/login-seller')">
                Вход для продавца
              </v-btn>
            </div>
          </v-card-text>
        </v-card>
      </v-menu>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useStore } from '@/stores/store';
import { computed, onMounted, watch } from 'vue';
import { storeToRefs } from 'pinia'

const router = useRouter()
const store = useStore()
const { userData, isAuthenticated, userName, userEmail } = storeToRefs(store)

const roleColorMap: { [key: string]: string } = {
  ADMIN: 'purple',
  SEAMSTRESS: 'blue',
  SELLER: 'red',
  CLIENT: 'primary',
  DEFAULT: '#49454F', // Default color
}

const avatarColor = computed(() => {
  if (!isAuthenticated.value || !userData.value) {
    return roleColorMap.DEFAULT
  }
  return roleColorMap[userData.value.role] || roleColorMap.DEFAULT
})

const user = computed(() => {
  return {
    initials: userName.value ? userName.value.substring(0, 2).toUpperCase() : '@',
    fullName: userName.value || '',
    email: userEmail.value || '',
  }
})

interface LoginButton {
  title: string
  route: string
}

const loginButtons: LoginButton[] = [
  { title: 'Вход для швей', route: '/login-seamstresses' },
  { title: 'Вход для продавца', route: '/login-seller' },
  { title: 'Вход для клиентов', route: '/login-clients' },
]

const onLoginButtonClick = (route: string) => {
  router.push(route)
}

const onClickButtonСabinet = () => {
  router.push('/cabinet/services')
}

const onClickButtonLogout = () => {
  store.logout()
  router.push('/')
}

const onClickButtonProfile = () => {
  router.push('/cabinet/profile')
}

const onClickButtonLogin = (url: string) => {
  router.push(url)
}

const onClickButtonAdminPanel = () => {
  router.push('/admin')
}

onMounted(() => {
  // Если пользователь авторизован, но данных о нем нет, загружаем их
  if (isAuthenticated.value && !userData.value) {
    store.fetchUserData()
  }
})

watch(
  () => userData.value?.role,
  (newRole) => {
    console.log('Роль пользователя изменилась:', newRole);
  },
)
</script>

<style scoped>
.avatar-text {
  text-transform: none !important; /* Отменяем преобразование текста в верхний регистр */
  letter-spacing: normal;
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}
</style>
