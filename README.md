# Publishing mizuui-liquid-glass-core, mizuui-liquid-glass-vue and mizuui-liquid-glass-react

You should publish THREE separate npm packages.

Consumers should be able to install only what they need:

npm install mizuui-mizuui-liquid-glass-core
npm install mizuui-mizuui-liquid-glass-vue
npm install mizuui-mizuui-liquid-glass-react

---

## STEP 1 - BUILD ORDER

Build in this order:

1. mizuui-liquid-glass-core
2. mizuui-liquid-glass-vue
3. mizuui-liquid-glass-react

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

cd packages/mizuui-liquid-glass-core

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

https://www.npmjs.com/package/mizuui-liquid-glass-core

---

## STEP 5 - UPDATE VUE PACKAGE

packages/mizuui-liquid-glass-vue/package.json

Replace:

"dependencies": {
"mizuui-liquid-glass-core": "0.1.0"
}

With:

"dependencies": {
"mizuui-liquid-glass-core": "^0.1.0"
}

Build:

cd packages/mizuui-liquid-glass-vue

npm install

npm run build

Verify:

dist/
├── mizuui-liquid-glass-vue.es.js
├── mizuui-liquid-glass-vue.umd.js
└── index.d.ts

---

## STEP 6 - PUBLISH VUE PACKAGE

npm publish --access public

Result:

https://www.npmjs.com/package/mizuui-liquid-glass-vue

---

## STEP 7 - UPDATE REACT PACKAGE

packages/mizuui-liquid-glass-react/package.json

Replace:

"dependencies": {
"mizuui-liquid-glass-core": "0.1.0"
}

With:

"dependencies": {
"mizuui-liquid-glass-core": "^0.1.0"
}

Ensure:

"peerDependencies": {
"react": "^19.0.0",
"react-dom": "^19.0.0"
}

Build:

cd packages/mizuui-liquid-glass-react

npm install

npm run build

Verify:

dist/
├── mizuui-liquid-glass-react.es.js
├── mizuui-liquid-glass-react.umd.js
└── index.d.ts

---

## STEP 8 - PUBLISH REACT PACKAGE

npm publish --access public

Result:

https://www.npmjs.com/package/mizuui-liquid-glass-react

---

## STEP 9 - TEST FROM A CLEAN PROJECT

Vue:

npm create vue@latest test-vue
cd test-vue

npm install mizuui-liquid-glass-vue

React:

npm create vite@latest test-react -- --template react-ts
cd test-react

npm install mizuui-liquid-glass-react

If both install and run correctly, your packages are good.

---

## STEP 10 - FUTURE RELEASES

When changing ONLY core:

cd packages/mizuui-liquid-glass-core

npm version patch
npm run build
npm publish

Then update wrappers:

mizuui-liquid-glass-vue:
mizuui-liquid-glass-core -> ^NEW_VERSION

mizuui-liquid-glass-react:
mizuui-liquid-glass-core -> ^NEW_VERSION

Rebuild and republish both wrappers.

---

## RECOMMENDED FIRST RELEASE

mizuui-liquid-glass-core 0.1.0
mizuui-liquid-glass-vue 0.1.0
mizuui-liquid-glass-react 0.1.0

Publish in that order:

1. mizuui-liquid-glass-core
2. mizuui-liquid-glass-vue
3. mizuui-liquid-glass-react

That is the standard npm approach for a shared core with framework-specific wrappers.
