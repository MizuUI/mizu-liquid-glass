import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      // Use the package sources directly so the playground never needs a build.
      'mizuui-liquid-glass-vue': fileURLToPath(
        new URL('../packages/mizuui-liquid-glass-vue/src/index.js', import.meta.url),
      ),
      'mizuui-liquid-glass-core': fileURLToPath(
        new URL('../packages/mizuui-liquid-glass-core/src/index.js', import.meta.url),
      ),
    },
  },
})
