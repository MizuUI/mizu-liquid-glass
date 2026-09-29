const STYLE_ID = 'mizuui-liquid-glass-core-styles'

const CSS = `
.liquid-glass {
  position: relative;
  isolation: isolate;
  border-radius: var(--lg-radius, 24px);
  -webkit-backdrop-filter: var(--lg-backdrop, none);
  backdrop-filter: var(--lg-backdrop, none);
  transform: translateZ(0);
  box-shadow: var(--lg-shadow, none);
}

.liquid-glass::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
  border-radius: inherit;
  pointer-events: none;
  box-shadow:
    inset 2px 2px 1px -2px rgba(255, 255, 255, calc(0.9 * var(--lg-specular, 1))),
    inset -1.5px -1.5px 1px -1.5px rgba(255, 255, 255, calc(0.6 * var(--lg-specular, 1))),
    inset 0 0 6px 1px rgba(255, 255, 255, calc(0.25 * var(--lg-specular, 1)));
}
`

export function injectStyles() {
  if (typeof document === 'undefined') return
  if (document.getElementById(STYLE_ID)) return

  const style = document.createElement('style')
  style.id = STYLE_ID
  style.textContent = CSS
  document.head.appendChild(style)
}
