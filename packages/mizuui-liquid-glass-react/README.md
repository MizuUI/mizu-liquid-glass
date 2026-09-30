# mizuui-liquid-glass-react

`<LiquidGlass>` for React. Wrap anything and it sits on a pane of real glass —
the backdrop is refracted through a bevel, not blurred into frost.

```bash
npm install @mizuui/liquid-glass-react
```

## Usage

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

Or with a custom element:

```tsx
<LiquidGlass as="button" radius={24} strength={70}>
  Click Me
</LiquidGlass>
```

## Props

All `@mizuui/liquid-glass-core` options are exposed as props:

- `radius`
- `depth`
- `strength`
- `falloff`
- `chromaticAberration`
- `blur`
- `saturation`
- `brightness`
- `specular`
- `resolution`
- `fallbackBlur`
- `shadow`

### Additional Props

| Prop | Default | Description                                         |
| ---- | ------- | --------------------------------------------------- |
| `as` | `"div"` | Element or component to render as the glass surface |

## Ref API

A ref can be used to access the component's `refresh()` method.

```tsx
import { useRef } from "react";
import LiquidGlass from "@mizuui/liquid-glass-react";

export default function App() {
  const glassRef = useRef(null);

  return (
    <>
      <button onClick={() => glassRef.current?.refresh()}>Refresh</button>

      <LiquidGlass ref={glassRef}>Content</LiquidGlass>
    </>
  );
}
```

## Notes

The effect needs something behind it to bend, and the element sizes itself from
its content. Give it padding and a width like any other element.

## Related packages

- [`@mizuui/liquid-glass-core`](../mizuui-liquid-glass-core/README.md) — framework-agnostic rendering engine
- [`@mizuui/liquid-glass-vue`](../mizuui-liquid-glass-vue/README.md) — `<LiquidGlass>` for Vue 3

## Development

This package is part of the [Liquid Glass monorepo](../../README.md). See
[BUILDING.md](../../BUILDING.md) for how to build from source and
[PUBLISHING.md](../../PUBLISHING.md) for the release process.

## License

[MIT](../../LICENSE) © MizuUI
