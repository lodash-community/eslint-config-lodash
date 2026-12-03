[![npm version](https://img.shields.io/npm/v/eslint-config-lodash)](https://www.npmjs.com/package/eslint-config-lodash)
[![lint](https://github.com/lodash-community/eslint-config-lodash/actions/workflows/lint.yml/badge.svg)](https://github.com/lodash-community/eslint-config-lodash/actions/workflows/lint.yml)
[![test](https://github.com/lodash-community/eslint-config-lodash/actions/workflows/test.yml/badge.svg)](https://github.com/lodash-community/eslint-config-lodash/actions/workflows/test.yml)
[![ESLint Recommended](https://img.shields.io/badge/eslint-recommended-%234B32C3)](https://github.com/eslint-recommended)

# eslint-config-lodash

ESLint flat config for [Lodash](https://lodash.com/)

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

Import the shareable config in your ESLint configuration file.

This example uses `eslint.config.ts`. For setup, see [ESLint's guide to TypeScript configuration files](https://eslint.org/docs/latest/use/configure/configuration-files#typescript-configuration-files).

```typescript
import lodash from 'eslint-config-lodash'

export default [
  lodash
]
```

## 📖 Usage

Run ESLint from your project root.

```sh
npx eslint .
```

## 🧩 Included configs and plugins

- Recommended rules for Lodash usage. [eslint-plugin-lodash](https://www.npmjs.com/package/eslint-plugin-lodash)
- Suggestions for native alternatives to Lodash and Underscore methods. [eslint-plugin-you-dont-need-lodash-underscore](https://www.npmjs.com/package/eslint-plugin-you-dont-need-lodash-underscore)
