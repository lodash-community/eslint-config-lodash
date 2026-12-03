[![npm version](https://badge.fury.io/js/eslint-config-lodash.svg)](https://badge.fury.io/js/eslint-config-lodash)
[![lint](https://github.com/lodash-community/eslint-config-lodash/actions/workflows/lint.yml/badge.svg)](https://github.com/lodash-community/eslint-config-lodash/actions/workflows/lint.yml)
[![ESLint Recommended](https://img.shields.io/badge/eslint-recommended-%234B32C3)](https://github.com/eslint-recommended)

# eslint-config-lodash

ESLint Shareable Config for [Lodash](https://lodash.com/)

## Overview

`eslint-config-lodash` is using following configurations and plugins.

- [eslint-plugin-lodash](https://www.npmjs.com/package/eslint-plugin-lodash)
- [eslint-plugin-you-dont-need-lodash-underscore](https://www.npmjs.com/package/eslint-plugin-you-dont-need-lodash-underscore)

## Requirements

- Node.js `^20.19.0 || ^22.13.0 || >=24`
- ESLint `^10.0.0`
- Lodash `4.x` (the version targeted by the lint rules)

## Installation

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

## Usage

Import the shareable config in your ESLint configuration file.

This example uses `eslint.config.ts`. For setup, see [ESLint's guide to TypeScript configuration files](https://eslint.org/docs/latest/use/configure/configuration-files#typescript-configuration-files).

```typescript
import lodash from 'eslint-config-lodash'

export default [
  lodash
]
```

### Migrating from `.eslintrc`

Upgrade to ESLint v10 and replace `extends: ['lodash']` with the import shown above. Migrate any additional settings from your `.eslintrc` using the [ESLint configuration migration guide](https://eslint.org/docs/latest/use/configure/migration-guide).
