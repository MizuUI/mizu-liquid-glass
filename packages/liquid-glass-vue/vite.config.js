import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: fileURLToPath(new URL('./src/index.js', import.meta.url)),
      name: 'LiquidGlassVue',
      fileName: (format) => `liquid-glass-vue.${format}.js`,
      formats: ['es', 'umd'],
    },
    rollupOptions: {
      external: ['vue', 'liquid-glass-core'],
      output: {
        exports: 'named',
        globals: {
          vue: 'Vue',
          'liquid-glass-core': 'LiquidGlassCore',
        },
      },
    },
  },
})
