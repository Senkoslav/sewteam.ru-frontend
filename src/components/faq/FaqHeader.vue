<template>
  <v-container class="faq-header-container">
    <v-row>
      <v-col>
        <h1 class="faq-header-title">F.A.Q.</h1>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts"></script>

<style scoped>
.faq-header-container {
  padding: 0 10px;
  width: 100%;
}

.faq-header-title {
  color: var(--Main, #181b11);
  font-family: Poppins;
  font-size: 32px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}
</style>
