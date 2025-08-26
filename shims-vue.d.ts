// vue-shim.d.ts

import type { AxiosInstance } from 'axios';

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}

// declare module 'vue3-yandex-metrika'

declare module 'vue' {
  interface ComponentCustomProperties {
    $axios: AxiosInstance;
  }
}
