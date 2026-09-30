# Building From Source

This guide is for anyone who wants to clone this repository and build the
Liquid Glass packages and playground themselves, rather than installing the
published npm packages.

> Looking to just *use* Liquid Glass in your own app? You don't need this
> guide — install the package you need from npm and follow its README:
> [core](packages/mizuui-liquid-glass-core/README.md),
> [Vue](packages/mizuui-liquid-glass-vue/README.md),
> [React](packages/mizuui-liquid-glass-react/README.md).

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm 9 or later (npm workspaces are used to manage the monorepo)

## 1. Clone and install

```bash
git clone https://github.com/mizuui/liquid-glass.git
cd liquid-glass
npm install
```

This installs dependencies for every workspace (`packages/*` and
`playground`) in one pass.

## 2. Repository layout

```
package.json                     # root workspace config
packages/
  mizuui-liquid-glass-core/      # framework-agnostic engine, no build step
  mizuui-liquid-glass-react/     # React wrapper, built with Vite
  mizuui-liquid-glass-vue/       # Vue 3 wrapper, built with Vite
playground/                      # Vite + Vue demo app for local development
```

## 3. Run the playground (fastest way to see changes live)

```bash
npm run dev
```

This runs the `playground` workspace's Vite dev server, which consumes the
Vue package. Open the printed local URL in your browser.

## 4. Build an individual package

Each framework package is built with Vite and outputs to its own `dist/`
folder. Run from the repository root using the workspace flag, or `cd` into
the package directory and run `npm run build` directly:

```bash
# From the repo root
npm run build --workspace mizuui-liquid-glass-vue
npm run build --workspace mizuui-liquid-glass-react

# Or from inside a package
cd packages/mizuui-liquid-glass-vue
npm run build
```

`mizuui-liquid-glass-core` has **no build step** — it ships its ES module
source directly, so there is nothing to compile.

## 5. Build the playground for production

```bash
npm run build:playground
```

## 6. Verify a package before publishing

From inside the package you changed:

```bash
npm pack --dry-run
```

This lists exactly which files would be included in the published tarball,
without actually publishing anything. Check that `dist/` (if applicable),
`index.d.ts`, and `README.md` are present.

## 7. Type checking

Each framework package ships hand-written `index.d.ts` declarations. If you
change a component's public props or return types, update the matching
`index.d.ts` in that package alongside the implementation — TypeScript
consumers rely on it directly and it is not currently generated from source.

## Troubleshooting

| Symptom | Likely cause |
| --- | --- |
| `Cannot find module 'react'` when building the React package | `react`/`react-dom` missing from that package's `devDependencies` |
| `Missing script: "build"` in the core package | Expected — core has no build step |
| Consumer gets no autocomplete / type errors after install | `types` missing from `package.json` and/or the `exports` map |
| Component imports as `undefined` at runtime | Named vs. default export mismatch between `src/index.*` and `index.d.ts` |

## Publishing a new version

See [PUBLISHING.md](PUBLISHING.md) for the full, verified release process.
