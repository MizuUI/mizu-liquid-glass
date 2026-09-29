export interface LiquidGlassOptions {
  radius?: number
  depth?: number
  strength?: number
  falloff?: number
  chromaticAberration?: number
  blur?: number
  saturation?: number
  brightness?: number
  specular?: number
  resolution?: number
  fallbackBlur?: number
  shadow?: boolean
}

export interface LiquidGlassInstance {
  readonly options: Required<LiquidGlassOptions>
  update(options: LiquidGlassOptions): void
  refresh(): void
  destroy(): void
}

export declare const defaultOptions: Required<LiquidGlassOptions>

export declare function createLiquidGlass(
  element: HTMLElement,
  options?: LiquidGlassOptions,
): LiquidGlassInstance

export declare function createDisplacementMap(options: {
  width: number
  height: number
  radius?: number
  depth?: number
  falloff?: number
  resolution?: number
}): { href: string; width: number; height: number }

export declare function injectStyles(): void
