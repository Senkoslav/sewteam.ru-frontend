import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue({
      template: {
        compilerOptions: {
          // i am ignorning '<v-slide-item>' tag
          isCustomElement: (tag) => ['v-slide-item'].includes(tag),
        },
      },
    }),
    vueJsx(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5173, // Change to another port
  },
  // server: {
  //   proxy: {
  //     '/auth': {
  //       target: 'http://127.0.0.1:8080',
  //       changeOrigin: true, // обязательно
  //       rewrite: (path) => path.replace(/^\/auth/, ''), // необязательно, если backend обрабатывает /auth
  //     },
  //   },
  // },
})
