# mizuui-liquid-glass-vue

`<LiquidGlass>` for Vue 3. Wrap anything and it sits on a pane of real glass —
the backdrop is refracted through a bevel, not blurred into frost.

```bash
npm install @mizuui/liquid-glass-vue
```

## Usage

Per-component:

```vue
<script setup>
import { LiquidGlass } from "@mizuui/liquid-glass-vue";
</script>

<template>
  <LiquidGlass :radius="28" :strength="80">
    <h1>Anything in here sits on glass</h1>
  </LiquidGlass>
</template>
```

Or register it globally so the tag is available everywhere:

```js
import { createApp } from "vue";
import LiquidGlassPlugin from "@mizuui/liquid-glass-vue";

createApp(App).use(LiquidGlassPlugin).mount("#app");
```

## Props

All [`mizuui-liquid-glass-core`](../mizuui-liquid-glass-core/README.md) options are exposed as
props: `radius`, `depth`, `strength`, `falloff`, `chromaticAberration`, `blur`,
`saturation`, `brightness`, `specular`, `resolution`, `fallbackBlur`.

`as` changes the rendered tag (default `div`).

The effect needs something behind it to bend, and the element sizes itself from
its content — give it padding and a width like any other element.

## Related packages

- [`@mizuui/liquid-glass-core`](../mizuui-liquid-glass-core/README.md) — framework-agnostic rendering engine
- [`@mizuui/liquid-glass-react`](../mizuui-liquid-glass-react/README.md) — `<LiquidGlass>` for React

## Development

This package is part of the [Liquid Glass monorepo](../../README.md). See
[BUILDING.md](../../BUILDING.md) for how to build from source and
[PUBLISHING.md](../../PUBLISHING.md) for the release process.

## License

[MIT](../../LICENSE) © MizuUI
