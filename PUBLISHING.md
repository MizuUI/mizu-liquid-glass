# Publishing Guide

This document describes the current, verified process for publishing the
Liquid Glass packages to npm. It reflects what has actually worked in
practice — follow it in order.

## Package structure

```
packages/
├── mizuui-liquid-glass-core    (@mizuui/liquid-glass-core)
├── mizuui-liquid-glass-vue     (@mizuui/liquid-glass-vue)
└── mizuui-liquid-glass-react   (@mizuui/liquid-glass-react)
```

**Publish order:** Core → Vue → React. Both Vue and React depend on Core, so
Core must always be published first if it has changed.

---

## Step 1 — Core package

The core package has **no build step**. Its `package.json` points directly at
source:

```json
{
  "main": "./src/index.js",
  "module": "./src/index.js",
  "types": "./index.d.ts"
}
```

Do **not** run `npm run build` for core unless a build script has been added —
it has no `build` script by design and the command will fail with
`Missing script: "build"`.

## Step 2 — Verify package contents

From `packages/mizuui-liquid-glass-core`:

```bash
# Bumps the version (safe to run even if it reports nothing to commit)
npm version patch

# Shows exactly which files npm will publish, without publishing
npm pack --dry-run
```

## Step 3 — Log in to npm

```bash
npm whoami      # check the currently logged-in account
npm login       # if needed
```

## Step 4 — Publish core

From `packages/mizuui-liquid-glass-core`:

```bash
npm publish --access public
```

Result: https://www.npmjs.com/package/@mizuui/liquid-glass-core

## Step 5 — Update the Vue package

Make sure `package.json` and imports reference the **published** core
package, not the internal workspace alias:

```json
{
  "name": "@mizuui/liquid-glass-vue",
  "dependencies": {
    "@mizuui/liquid-glass-core": "^0.1.0"
  }
}
```

```js
// Before
import { createLiquidGlass, defaultOptions } from "liquid-glass-core";

// After
import { createLiquidGlass, defaultOptions } from "@mizuui/liquid-glass-core";
```

## Step 6 — Build the Vue package

From `packages/mizuui-liquid-glass-vue`:

```bash
npm install
npm run build
```

Verify the `dist/` folder was produced, e.g.:

```
dist/
├── mizuui-liquid-glass-vue.es.js
└── mizuui-liquid-glass-vue.umd.js
```

## Step 7 — Publish the Vue package

```bash
npm publish --access public
```

Result: https://www.npmjs.com/package/@mizuui/liquid-glass-vue

## Step 8 — Update the React package

```json
{
  "name": "@mizuui/liquid-glass-react",
  "dependencies": {
    "@mizuui/liquid-glass-core": "^0.1.0"
  },
  "peerDependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  }
}
```

```js
// Before
import { createLiquidGlass, defaultOptions } from "liquid-glass-core";

// After
import { createLiquidGlass, defaultOptions } from "@mizuui/liquid-glass-core";
```

## Step 9 — React development dependencies

React must also be present in `devDependencies` for local development and
building (peer dependencies are not installed automatically):

```json
{
  "devDependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "@vitejs/plugin-react": "^5.0.0",
    "typescript": "^5.0.0",
    "vite": "^7.0.0"
  }
}
```

Without this you will see `Cannot find module 'react'` when building.

## Step 10 — Build the React package

From `packages/mizuui-liquid-glass-react`:

```bash
npm install
npm run build
```

Verify the `dist/` folder was produced.

## Step 11 — Publish the React package

```bash
npm publish --access public
```

Result: https://www.npmjs.com/package/@mizuui/liquid-glass-react

---

## Important lessons learned

1. `npm version patch` is **not** required for a first publish.
2. `npm version patch` increments the version correctly, but can trigger
   workspace dependency resolution afterwards — re-check `package.json`
   references after running it.
3. A recurring source of publish failures was package references still
   pointing at the workspace-local name `liquid-glass-core` instead of the
   published `@mizuui/liquid-glass-core`.
4. The core package intentionally has **no build script**. `npm run build`
   failing there with `Missing script: "build"` is expected, not a bug.
5. `npm pack --dry-run` is the safest way to verify exactly which files will
   be published before running `npm publish`.
6. Both `package.json` **and** the `exports` map need a `"types"` entry
   pointing at `index.d.ts` for consumers to get type definitions — a
   missing `types` condition in `exports` is easy to miss and does not
   surface as a build error, only as broken types/behavior for consumers.

---

## Final package names

- `@mizuui/liquid-glass-core`
- `@mizuui/liquid-glass-vue`
- `@mizuui/liquid-glass-react`

## Consumer installs

```bash
npm install @mizuui/liquid-glass-core
npm install @mizuui/liquid-glass-vue
npm install @mizuui/liquid-glass-react
```

## Release process for future changes

**Core changes:**
1. Update code.
2. `npm version patch`
3. `npm publish --access public`

**Vue changes:**
1. Update code.
2. `npm run build`
3. `npm version patch`
4. `npm publish --access public`

**React changes:**
1. Update code.
2. `npm run build`
3. `npm version patch`
4. `npm publish --access public`

Always publish Core before publishing Vue or React if they depend on a newer
Core version.
