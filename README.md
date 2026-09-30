# Liquid Glass

Real refracting glass for the web — not frosted blur. Liquid Glass generates
an SVG displacement map for a rounded bevel and feeds it through
`backdrop-filter`, so whatever sits behind an element is genuinely bent
through glass instead of being blurred into frost.

This monorepo contains a framework-agnostic core engine plus thin wrapper
components for Vue 3 and React.

| Package | Version | Description |
| --- | --- | --- |
| [`@mizuui/liquid-glass-core`](packages/mizuui-liquid-glass-core/README.md) | [![npm](https://img.shields.io/npm/v/@mizuui/liquid-glass-core)](https://www.npmjs.com/package/@mizuui/liquid-glass-core) | Framework-agnostic rendering engine, no build step |
| [`@mizuui/liquid-glass-vue`](packages/mizuui-liquid-glass-vue/README.md) | [![npm](https://img.shields.io/npm/v/@mizuui/liquid-glass-vue)](https://www.npmjs.com/package/@mizuui/liquid-glass-vue) | `<LiquidGlass>` component for Vue 3 |
| [`@mizuui/liquid-glass-react`](packages/mizuui-liquid-glass-react/README.md) | [![npm](https://img.shields.io/npm/v/@mizuui/liquid-glass-react)](https://www.npmjs.com/package/@mizuui/liquid-glass-react) | `<LiquidGlass>` component for React |

## Quick start

**Vue**

```bash
npm install @mizuui/liquid-glass-vue
```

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

**React**

```bash
npm install @mizuui/liquid-glass-react
```

```tsx
import LiquidGlass from "@mizuui/liquid-glass-react";

export default function App() {
  return (
    <LiquidGlass radius={28} strength={80}>
      <h1>Anything in here sits on glass</h1>
    </LiquidGlass>
  );
}
```

**Vanilla JS**

```bash
npm install @mizuui/liquid-glass-core
```

```js
import { createLiquidGlass } from "@mizuui/liquid-glass-core";

const glass = createLiquidGlass(document.querySelector("#panel"), {
  radius: 28,
  strength: 80,
});
```

See each package's README (linked in the table above) for the full list of
props/options, browser support notes, and the ref/instance API.

## Repository structure

```
package.json                     # root workspace config (npm workspaces)
packages/
  mizuui-liquid-glass-core/      # rendering engine — plain ESM, no build step
  mizuui-liquid-glass-vue/       # Vue 3 wrapper — built with Vite
  mizuui-liquid-glass-react/     # React wrapper — built with Vite
playground/                      # Vite + Vue demo app used for local development
```

## Documentation

- [BUILDING.md](BUILDING.md) — how to clone this repo, install dependencies,
  and build the packages/playground yourself.
- [PUBLISHING.md](PUBLISHING.md) — the verified process for releasing new
  versions of the packages to npm.

## Browser support

The real refraction effect relies on `backdrop-filter: url(#filter)`, which
currently only works in Chromium-based browsers. Safari and Firefox
automatically fall back to a plain blur plus a specular rim so the component
still looks reasonable everywhere.

## License

[MIT](LICENSE) © MizuUI

