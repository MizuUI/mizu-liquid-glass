import type { DefineComponent, Plugin } from 'vue'
import type { LiquidGlassOptions } from '@mizuui/liquid-glass-core'

export interface LiquidGlassProps extends LiquidGlassOptions {
  as?: string | object
}

export declare const LiquidGlass: DefineComponent<LiquidGlassProps>

declare const plugin: Plugin
export default plugin
