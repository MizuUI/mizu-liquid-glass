import { createDisplacementMap } from './displacement.js'
import { createGlassFilter } from './filter.js'
import { injectStyles } from './styles.js'

export const defaultOptions = {
  /** Corner radius in px. Keep in sync with any border-radius you set yourself. */
  radius: 30,
  /** Thickness of the refracting bevel in px. */
  depth: 35,
  /** Maximum backdrop displacement in px. This is the strength of the lensing. */
  strength: 120,
  /** Falloff curve of the bevel. Higher = the bend is pushed closer to the edge. */
  falloff: 2,
  /** Per-channel offset in px. Gives the prism fringe real glass has. */
  chromaticAberration: 0,
  /** Backdrop blur in px. Leave at 0 — blur is frosted glass, not liquid glass. */
  blur: 15,
  /** Backdrop saturation multiplier. */
  saturation: 3,
  /** Backdrop brightness multiplier. */
  brightness: 1.04,
  /** Specular rim intensity, 0 disables it. */
  specular: 1,
  /** Max pixel size of the generated displacement map. */
  resolution: 512,
  /** Blur used when the browser cannot run SVG filters in a backdrop-filter. */
  fallbackBlur: 8,
}

let uid = 0

function supportsBackdropFilterUrl() {
  if (typeof CSS === 'undefined' || !CSS.supports) return false
  // Firefox parses backdrop-filter but silently drops url() references.
  return (
    CSS.supports('backdrop-filter', 'url(#x)') &&
    !/\bGecko\/\b/.test(navigator.userAgent ?? '')
  )
}

/**
 * Turns an element into a pane of liquid glass: everything behind it is
 * refracted through a generated bevel instead of being blurred.
 *
 * @param {HTMLElement} element
 * @param {Partial<typeof defaultOptions>} [options]
 */
export function createLiquidGlass(element, options = {}) {
  injectStyles()

  let config = { ...defaultOptions, ...options }
  let destroyed = false
  let frame = 0

  const useFilter = supportsBackdropFilterUrl()
  const filter = useFilter ? createGlassFilter(`liquid-glass-${++uid}`) : null

  element.classList.add('liquid-glass')

  function applyBackdrop() {
    const layers = []
    if (config.brightness !== 1) layers.push(`brightness(${config.brightness})`)
    if (config.saturation !== 1) layers.push(`saturate(${config.saturation})`)

    if (filter) {
      if (config.blur > 0) layers.push(`blur(${config.blur}px)`)
      layers.push(filter.url)
    } else if (config.fallbackBlur > 0) {
      layers.push(`blur(${config.fallbackBlur}px)`)
    }

    element.style.setProperty('--lg-backdrop', layers.join(' ') || 'none')
    element.style.setProperty('--lg-radius', `${config.radius}px`)
    element.style.setProperty('--lg-specular', String(config.specular))
  }

  function render() {
    frame = 0
    if (destroyed || !filter) return

    const { width, height } = element.getBoundingClientRect()
    if (width < 1 || height < 1) return

    const map = createDisplacementMap({
      width,
      height,
      radius: config.radius,
      depth: config.depth,
      falloff: config.falloff,
      resolution: config.resolution,
    })

    filter.update({
      map: { ...map, displayWidth: width, displayHeight: height },
      scale: config.strength,
      aberration: config.chromaticAberration,
      blur: 0,
    })
  }

  function schedule() {
    if (destroyed || frame) return
    frame = requestAnimationFrame(render)
  }

  const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null
  observer?.observe(element)

  applyBackdrop()
  schedule()

  return {
    get options() {
      return { ...config }
    },

    update(next = {}) {
      config = { ...config, ...next }
      applyBackdrop()
      schedule()
    },

    refresh: schedule,

    destroy() {
      if (destroyed) return
      destroyed = true
      if (frame) cancelAnimationFrame(frame)
      observer?.disconnect()
      filter?.destroy()
      element.classList.remove('liquid-glass')
      element.style.removeProperty('--lg-backdrop')
      element.style.removeProperty('--lg-radius')
      element.style.removeProperty('--lg-specular')
    },
  }
}
