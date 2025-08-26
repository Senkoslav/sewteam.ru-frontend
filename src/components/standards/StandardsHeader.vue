<template>
  <v-container fluid class="standards-header-container">
    <v-row justify="center">
      <v-col cols="12" lg="10">
        <v-sheet class="standards-header-sheet py-8 px-16">
          <h1 class="standards-title mb-4">
            SewTeam стремится создать сервис с высокими стандартами
          </h1>
          <v-row>
            <v-col cols="auto" md="6">
              <p class="standards-text">
                Мы требуем от исполнителей полное соотвествие всем требованиям сервиса
              </p>
            </v-col>
          </v-row>
        </v-sheet>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts"></script>

<style scoped>
.standards-header-container {
  display: flex;
  align-items: center;
}

.standards-header-sheet {
  background-image: url('/bg02.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  border-radius: 32px;
  width: 90%;
}

.standards-title {
  color: var(--Tetriary, #eafde7);
  font-family: Poppins;
  font-size: 32px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.standards-text {
  color: var(--Tetriary, #eafde7);
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: 0.24px;
}
</style>
