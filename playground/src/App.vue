<script setup>
import { reactive } from 'vue'

const settings = reactive({
  radius: 30,
  depth: 35,
  strength: 120,
  chromaticAberration: 0,
  blur: 15,
  saturation: 3,
})

const position = reactive({ x: 0, y: 0 })

function startDrag(event) {
  if (event.target.closest('input')) return
  const startX = event.clientX - position.x
  const startY = event.clientY - position.y

  const move = (e) => {
    position.x = e.clientX - startX
    position.y = e.clientY - startY
  }
  const stop = () => {
    window.removeEventListener('pointermove', move)
    window.removeEventListener('pointerup', stop)
  }

  window.addEventListener('pointermove', move)
  window.addEventListener('pointerup', stop)
}
</script>

<template>
  <main>
    <LiquidGlass
      class="panel"
      v-bind="settings"
      :style="{ transform: `translate(${position.x}px, ${position.y}px)` }"
      @pointerdown="startDrag"
    >
      <h1>Liquid Glass</h1>
      <p>Drag me over the background to see the refraction.</p>

      <label v-for="(value, key) in settings" :key="key">
        <span>{{ key }}</span>
        <input
          v-model.number="settings[key]"
          type="range"
          min="0"
          :max="key === 'saturation' ? 3 : 120"
          :step="key === 'saturation' ? 0.05 : 1"
        />
        <output>{{ value }}</output>
      </label>
    </LiquidGlass>
  </main>
</template>

<style scoped>
main {
  display: grid;
  place-items: center;
  height: 100%;
  padding: 2rem;
}

.panel {
  width: min(420px, 100%);
  padding: 2rem;
  cursor: grab;
  touch-action: none;
}

.panel:active {
  cursor: grabbing;
}

h1 {
  font-size: 2rem;
  margin-bottom: 0.25rem;
}

p {
  margin-bottom: 1.5rem;
  opacity: 0.85;
}

label {
  display: grid;
  grid-template-columns: 9rem 1fr 3rem;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.85rem;
}

output {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
</style>

