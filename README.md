# Liquid Glass

Real refracting glass for the web, not just frosted blur.

Liquid Glass generates an SVG displacement map for a rounded bevel
and applies it through `backdrop-filter`, allowing the content behind
an element to be optically distorted.

Unlike conventional glass effects that rely primarily on blur,
Liquid Glass simulates refraction to create a more realistic
glass-like appearance.

The project is part of the MizuUI ecosystem.

---

## Overview

Liquid Glass is a monorepo containing:

- A framework-agnostic rendering engine.
- A Vue 3 component.
- A React component.
- A Vue playground for development and testing.

The core rendering engine is independent of any frontend framework,
allowing the effect to be integrated into different applications.

## Packages

| Package | Description |
|---|---|
| `@mizuui/liquid-glass-core` | Framework-agnostic rendering engine |
| `@mizuui/liquid-glass-vue` | LiquidGlass component for Vue 3 |
| `@mizuui/liquid-glass-react` | LiquidGlass component for React |

Each package can be installed independently.

---

# Quick Start

## Vue 3

Install the Vue package:

```bash
npm install @mizuui/liquid-glass-vue
```

Import and use the component:

```vue
<script setup>
import { LiquidGlass } from '@mizuui/liquid-glass-vue'
</script>

<template>
  <LiquidGlass
    :radius="28"
    :strength="80"
  >
    <h1>Anything in here sits on glass</h1>
  </LiquidGlass>
</template>
```

The component manages the underlying refraction effect while
allowing arbitrary Vue content to be displayed inside it.

## React

Install the React package:

```bash
npm install @mizuui/liquid-glass-react
```

Use the component:

```jsx
import LiquidGlass from '@mizuui/liquid-glass-react'

export default function App() {
  return (
    <LiquidGlass radius={28} strength={80}>
      <h1>Anything in here sits on glass</h1>
    </LiquidGlass>
  )
}
```

## Vanilla JavaScript

Install the core package:

```bash
npm install @mizuui/liquid-glass-core
```

Create a Liquid Glass instance:

```javascript
import { createLiquidGlass } from '@mizuui/liquid-glass-core'

const glass = createLiquidGlass(
  document.querySelector('#panel'),
  {
    radius: 28,
    strength: 80,
  }
)
```

The core package can be used without Vue or React.

---

# Local Development

## Requirements

Before running the project, ensure you have:

- Node.js
- npm
- A modern browser
- A terminal

The project uses npm workspaces and Vite.

For the full development and build instructions, see
[BUILDING.md](./BUILDING.md).

## Running the Playground

The repository includes a Vue 3 playground for testing
Liquid Glass during development.

### 1. Open the repository

Open the `mizu-liquid-glass` directory in VS Code.

The terminal should be at the repository root, alongside:

- `package.json`
- `README.md`
- `BUILDING.md`
- `packages/`
- `playground/`

### 2. Install dependencies

From the repository root:

```bash
npm install
```

This installs dependencies for the npm workspace.

### 3. Start the playground

Run:

```bash
cd playground
npm run dev
```

Alternatively, start the playground directly from the
repository root:

```bash
npm run dev --workspace=liquid-glass-playground
```

### 4. Open the application

Vite will display a local development address.

Typically:

```text
http://localhost:5173/
```

Open the address shown in your terminal.

The Liquid Glass playground should now be running.

### 5. Stop the development server

Press:

```text
Ctrl + C
```

in the terminal running Vite.

---

# Troubleshooting

## Missing Rollup Native Module on Apple Silicon

On Apple Silicon Macs, npm may occasionally fail to install
Rollup's platform-specific optional dependency.

The error looks like:

```text
Error: Cannot find module @rollup/rollup-darwin-arm64
```

This prevents Vite from starting.

### Solution

Return to the repository root:

```bash
cd ..
```

If you are already at the repository root, skip this step.

Install the missing Rollup dependency:

```bash
npm install --no-save --no-package-lock @rollup/rollup-darwin-arm64
```

Restart the playground:

```bash
npm run dev --workspace=liquid-glass-playground
```

This resolved the issue during development on an
Apple Silicon Mac.

### If the issue persists

Try reinstalling dependencies from the repository root:

```bash
rm -rf node_modules
npm install --include=optional
```

Then restart:

```bash
npm run dev --workspace=liquid-glass-playground
```

If necessary, consult npm's documentation about optional
dependencies and inspect the project's lockfile.

Avoid deleting `package-lock.json` unless you intend to
regenerate the dependency resolution.

---

## Node.js Compatibility

If the development server fails after dependency installation,
check the installed Node.js version:

```bash
node --version
```

If compatibility problems occur with a newer Node.js release,
try a supported LTS version.

For example, using nvm:

```bash
nvm install 22
nvm use 22
```

Reinstall dependencies if necessary:

```bash
npm install
```

Then start the playground again.

Always check the Node.js requirements of the installed
Vite version before changing Node versions.

---

## npm Security Warnings

npm may report dependency vulnerabilities during installation.

To inspect them:

```bash
npm audit
```

Review the affected packages and available fixes before
updating dependencies.

Avoid using:

```bash
npm audit fix --force
```

without reviewing the proposed changes, as it may introduce
breaking dependency upgrades.

---

# Repository Structure

```text
mizu-liquid-glass/
│
├── packages/
│   │
│   ├── mizuui-liquid-glass-core/
│   │   └── Framework-agnostic rendering engine
│   │
│   ├── mizuui-liquid-glass-vue/
│   │   └── Vue 3 component wrapper
│   │
│   └── mizuui-liquid-glass-react/
│       └── React component wrapper
│
├── playground/
│   │
│   ├── public/
│   ├── src/
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── BUILDING.md
├── PUBLISHING.md
├── LICENSE
├── package.json
└── README.md
```

## Core Package

`packages/mizuui-liquid-glass-core`

Contains the framework-independent rendering engine.

Responsible for generating and applying the optical
refraction effect.

## Vue Package

`packages/mizuui-liquid-glass-vue`

Provides the LiquidGlass component for Vue 3 applications.

## React Package

`packages/mizuui-liquid-glass-react`

Provides the LiquidGlass component for React applications.

## Playground

`playground/`

A Vite-powered Vue application used to develop and test
the Liquid Glass effect.

The playground imports package source files directly
using Vite aliases.

This means the playground does not require the Vue or
core packages to be built before development.

---

# Browser Support

The full refraction effect relies on:

```css
backdrop-filter: url(#filter);
```

This SVG-filter-based backdrop refraction is supported
primarily by Chromium-based browsers.

## Chromium

Uses the full SVG displacement effect where supported.

## Safari and Firefox

Falls back to a conventional backdrop blur and
specular edge treatment.

The fallback preserves a glass-like appearance without
requiring the full displacement effect.

Browser rendering behaviour may vary between versions.

For the latest compatibility details, consult the
individual package documentation.

---

# Documentation

Additional documentation is available in the repository.

## Building

[BUILDING.md](./BUILDING.md)

Instructions for installing dependencies, developing
the packages and producing builds.

## Publishing

[PUBLISHING.md](./PUBLISHING.md)

The verified process for publishing new package
versions to npm.

Individual packages may also contain their own README
files documenting their specific APIs and options.

---

# MizuUI Integration

Liquid Glass is designed to remain independent of
the main MizuUI component library.

The rendering engine can potentially be used to
provide an additional optical material for components
such as:

- Buttons
- Cards
- Dialogs
- Menus
- Dropdown panels
- Floating toolbars

This integration is planned separately from the
core Liquid Glass implementation.

The existing MizuUI glass appearance remains
independent of the Liquid Glass engine.

---

# License

MIT © MizuUI