import './assets/main.css'

import { createApp } from 'vue'
import LiquidGlassPlugin from '@mizuui/liquid-glass-vue'
import App from './App.vue'

createApp(App).use(LiquidGlassPlugin).mount('#app')
