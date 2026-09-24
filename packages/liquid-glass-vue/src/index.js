import LiquidGlass from './LiquidGlass.vue'

export { LiquidGlass }

export default {
  install(app, options = {}) {
    app.component(options.name ?? 'LiquidGlass', LiquidGlass)
  },
}
