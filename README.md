# MizuUI Liquid Glass Publishing Process

This is the process that worked for publishing the Liquid Glass packages to npm.

---

## PACKAGE STRUCTURE

packages/
├── mizuui-liquid-glass-core
├── mizuui-liquid-glass-vue
└── mizuui-liquid-glass-react

Publish order:

1. Core
2. Vue
3. React

Vue and React depend on Core.

---

## STEP 1 - CORE PACKAGE

Update package name:

{
"name": "@mizuui/liquid-glass-core"
}

The core package does NOT currently have a build step.

Its package.json exports source files directly:

{
"main": "./src/index.js",
"module": "./src/index.js"
}

Therefore do NOT run:

npm run build

unless a build script has been added later.

---

## STEP 2 - VERIFY PACKAGE CONTENTS

From:

packages/mizuui-liquid-glass-core

Run:

This will increase the version number (ignore errors):
npm version patch

This will pask the release:
npm pack --dry-run

This should show the files npm intends to publish.

---

## STEP 3 - LOGIN TO NPM

Check current account:

npm whoami

If needed:

npm login

---

## STEP 4 - PUBLISH CORE

From:

packages/mizuui-liquid-glass-core

Run:

npm publish --access public

If successful:

https://www.npmjs.com/package/@mizuui/liquid-glass-core

---

## STEP 5 - UPDATE VUE PACKAGE

package.json

{
"name": "@mizuui/liquid-glass-vue",

"dependencies": {
"@mizuui/liquid-glass-core": "^0.1.0"
}
}

Update imports:

FROM

import {
createLiquidGlass,
defaultOptions
} from 'liquid-glass-core'

TO

import {
createLiquidGlass,
defaultOptions
} from '@mizuui/liquid-glass-core'

---

## STEP 6 - BUILD VUE PACKAGE

From:

packages/mizuui-liquid-glass-vue

Install dependencies:

npm install

Build:

npm run build

Verify dist folder exists.

Example:

dist/
├── liquid-glass-vue.es.js
└── liquid-glass-vue.umd.js

---

## STEP 7 - PUBLISH VUE PACKAGE

npm publish --access public

Result:

https://www.npmjs.com/package/@mizuui/liquid-glass-vue

---

## STEP 8 - UPDATE REACT PACKAGE

package.json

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

Update imports:

FROM

import {
createLiquidGlass,
defaultOptions
} from 'liquid-glass-core';

TO

import {
createLiquidGlass,
defaultOptions
} from '@mizuui/liquid-glass-core';

---

## STEP 9 - REACT DEVELOPMENT DEPENDENCIES

React must exist in devDependencies for local development.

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

Without this you will see:

Cannot find module 'react'

---

## STEP 10 - BUILD REACT PACKAGE

From:

packages/mizuui-liquid-glass-react

Install dependencies:

npm install

Build:

npm run build

Verify dist folder exists.

---

## STEP 11 - PUBLISH REACT PACKAGE

npm publish --access public

Result:

https://www.npmjs.com/package/@mizuui/liquid-glass-react

---

## IMPORTANT LESSONS LEARNED

1. npm version patch is NOT required for first publish.

2. npm version patch successfully increments the version,
   but can trigger workspace dependency resolution afterwards.

3. The original issue was caused by package references
   still pointing at:

   liquid-glass-core

   instead of:

   @mizuui/liquid-glass-core

4. The core package currently has NO build script.

   Therefore:

   npm run build

   fails with:

   Missing script: "build"

   which is expected.

5. npm pack --dry-run is the safest way to verify
   package contents before publishing.

---

## FINAL PACKAGE NAMES

@mizuui/liquid-glass-core

@mizuui/liquid-glass-vue

@mizuui/liquid-glass-react

---

## CONSUMER INSTALLS

Vue:

npm install @mizuui/liquid-glass-vue

React:

npm install @mizuui/liquid-glass-react

Core:

npm install @mizuui/liquid-glass-core

---

## RELEASE PROCESS FOR FUTURE CHANGES

Core Changes:

1. Update code
2. npm version patch
3. npm publish --access public

Vue Changes:

1. Update code
2. npm run build
3. npm version patch
4. npm publish --access public

React Changes:

1. Update code
2. npm run build
3. npm version patch
4. npm publish --access public

Always publish Core before publishing Vue or React
if they depend on a newer Core version.
