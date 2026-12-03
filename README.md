[![npm version](https://img.shields.io/npm/v/eslint-config-lodash)](https://www.npmjs.com/package/eslint-config-lodash)
[![lint](https://github.com/lodash-community/eslint-config-lodash/actions/workflows/lint.yml/badge.svg)](https://github.com/lodash-community/eslint-config-lodash/actions/workflows/lint.yml)
[![test](https://github.com/lodash-community/eslint-config-lodash/actions/workflows/test.yml/badge.svg)](https://github.com/lodash-community/eslint-config-lodash/actions/workflows/test.yml)

# eslint-config-lodash

ESLint flat config for [Lodash](https://lodash.com/)

## ✨ Concept

- Builds on the recommended configuration from [eslint-plugin-lodash](https://www.npmjs.com/package/eslint-plugin-lodash).
- Prefers native JavaScript APIs where a suitable alternative to Lodash exists.

## ✅ Requirements

- Node.js `^20.19.0 || ^22.13.0 || >=24`
- ESLint `^10.0.0`
- Lodash `4.x` (the version targeted by the lint rules)

## ⬇️ Installation

npm:

```sh
npm i -D eslint-config-lodash
```

Yarn:

```sh
yarn add -D eslint-config-lodash
```

pnpm:

```sh
pnpm add -D eslint-config-lodash
```

## ⚙️ Configuration files

Add the shareable config to your [ESLint configuration file](https://eslint.org/docs/latest/use/configure/configuration-files).

### JavaScript configuration

#### ES modules

Use `eslint.config.mjs`, or use `eslint.config.js` in a project with `"type": "module"`.

```javascript
import { lodash } from 'eslint-config-lodash'

export default [
  lodash
]
```

#### CommonJS

Use `eslint.config.cjs`, or use `eslint.config.js` when `type` is `"commonjs"` or absent from `package.json`.

```javascript
const { lodash } = require('eslint-config-lodash')

module.exports = [
  lodash
]
```

### TypeScript configuration

On Node.js, install `jiti` 2.2.0 or later to use ESLint's default TypeScript configuration loader. See [ESLint's guide to TypeScript configuration files](https://eslint.org/docs/latest/use/configure/configuration-files#typescript-configuration-files).

```sh
npm install -D jiti
```

#### ES modules

Use `eslint.config.mts`, or use `eslint.config.ts` in a project with `"type": "module"`.

```typescript
import { lodash } from 'eslint-config-lodash'

export default [
  lodash
]
```

#### CommonJS

Use `eslint.config.cts`, or use `eslint.config.ts` when `type` is `"commonjs"` or absent from `package.json`.

```typescript
const { createRequire } = require('node:module')
const { lodash } = createRequire(__filename)('eslint-config-lodash')

module.exports = [
  lodash
]
```

## 📖 Usage

Run ESLint from your project root.

```sh
npx eslint .
```

## 🧩 Included configs and plugins

- [eslint-plugin-lodash](https://www.npmjs.com/package/eslint-plugin-lodash) — Recommended rules for Lodash usage.
- [eslint-plugin-you-dont-need-lodash-underscore](https://www.npmjs.com/package/eslint-plugin-you-dont-need-lodash-underscore) — Suggestions for native alternatives to Lodash and Underscore methods.
