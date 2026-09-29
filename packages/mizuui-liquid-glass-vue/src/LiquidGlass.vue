<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { createLiquidGlass, defaultOptions } from '@mizuui/liquid-glass-core'

const props = defineProps({
  /** Element or component to render as the glass surface. */
  as: { type: [String, Object], default: 'div' },
  radius: { type: Number, default: defaultOptions.radius },
  depth: { type: Number, default: defaultOptions.depth },
  strength: { type: Number, default: defaultOptions.strength },
  falloff: { type: Number, default: defaultOptions.falloff },
  chromaticAberration: { type: Number, default: defaultOptions.chromaticAberration },
  blur: { type: Number, default: defaultOptions.blur },
  saturation: { type: Number, default: defaultOptions.saturation },
  brightness: { type: Number, default: defaultOptions.brightness },
  specular: { type: Number, default: defaultOptions.specular },
  resolution: { type: Number, default: defaultOptions.resolution },
  fallbackBlur: { type: Number, default: defaultOptions.fallbackBlur },
  shadow: { type: Boolean, default: defaultOptions.shadow },
})

const root = ref(null)
let glass = null

const options = () => ({
  radius: props.radius,
  depth: props.depth,
  strength: props.strength,
  falloff: props.falloff,
  chromaticAberration: props.chromaticAberration,
  blur: props.blur,
  saturation: props.saturation,
  brightness: props.brightness,
  specular: props.specular,
  resolution: props.resolution,
  fallbackBlur: props.fallbackBlur,
  shadow: props.shadow,
})

onMounted(() => {
  const element = root.value instanceof HTMLElement ? root.value : root.value?.$el
  if (element instanceof HTMLElement) glass = createLiquidGlass(element, options())
})

watch(options, (next) => glass?.update(next))

onBeforeUnmount(() => {
  glass?.destroy()
  glass = null
})

defineExpose({
  refresh: () => glass?.refresh(),
})
</script>

<template>
  <component :is="as" ref="root">
    <slot />
  </component>
</template>
