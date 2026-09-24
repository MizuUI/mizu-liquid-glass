# Publishing liquid-glass-core, liquid-glass-vue and liquid-glass-react

You should publish THREE separate npm packages.

Consumers should be able to install only what they need:

npm install mizuui-liquid-glass-core
npm install mizuui-liquid-glass-vue
npm install mizuui-liquid-glass-react

---

## STEP 1 - BUILD ORDER

Build in this order:

1. liquid-glass-core
2. liquid-glass-vue
3. liquid-glass-react

The wrappers depend on the core package.

---

## STEP 2 - ROOT WORKSPACE PACKAGE.JSON

At the repo root:

{
"private": true,
"workspaces": [
"packages/*",
"playground"
]
}

---

## STEP 3 - BUILD CORE

cd packages/liquid-glass-core

npm version patch

npm run build

Verify:

dist/
├── index.js
├── index.cjs
└── index.d.ts

---

## STEP 4 - PUBLISH CORE

Login once:

npm login

Check who you are:

npm whoami

Publish:

npm publish --access public

Result:

https://www.npmjs.com/package/liquid-glass-core

---

## STEP 5 - UPDATE VUE PACKAGE

packages/liquid-glass-vue/package.json

Replace:

"dependencies": {
"liquid-glass-core": "0.1.0"
}

With:

"dependencies": {
"liquid-glass-core": "^0.1.0"
}

Build:

cd packages/liquid-glass-vue

npm install

npm run build

Verify:

dist/
├── liquid-glass-vue.es.js
├── liquid-glass-vue.umd.js
└── index.d.ts

---

## STEP 6 - PUBLISH VUE PACKAGE

npm publish --access public

Result:

https://www.npmjs.com/package/liquid-glass-vue

---

## STEP 7 - UPDATE REACT PACKAGE

packages/liquid-glass-react/package.json

Replace:

"dependencies": {
"liquid-glass-core": "0.1.0"
}

With:

"dependencies": {
"liquid-glass-core": "^0.1.0"
}

Ensure:

"peerDependencies": {
"react": "^19.0.0",
"react-dom": "^19.0.0"
}

Build:

cd packages/liquid-glass-react

npm install

npm run build

Verify:

dist/
├── liquid-glass-react.es.js
├── liquid-glass-react.umd.js
└── index.d.ts

---

## STEP 8 - PUBLISH REACT PACKAGE

npm publish --access public

Result:

https://www.npmjs.com/package/liquid-glass-react

---

## STEP 9 - TEST FROM A CLEAN PROJECT

Vue:

npm create vue@latest test-vue
cd test-vue

npm install liquid-glass-vue

React:

npm create vite@latest test-react -- --template react-ts
cd test-react

npm install liquid-glass-react

If both install and run correctly, your packages are good.

---

## STEP 10 - FUTURE RELEASES

When changing ONLY core:

cd packages/liquid-glass-core

npm version patch
npm run build
npm publish

Then update wrappers:

liquid-glass-vue:
liquid-glass-core -> ^NEW_VERSION

liquid-glass-react:
liquid-glass-core -> ^NEW_VERSION

Rebuild and republish both wrappers.

---

## RECOMMENDED FIRST RELEASE

liquid-glass-core 0.1.0
liquid-glass-vue 0.1.0
liquid-glass-react 0.1.0

Publish in that order:

1. liquid-glass-core
2. liquid-glass-vue
3. liquid-glass-react

That is the standard npm approach for a shared core with framework-specific wrappers.
