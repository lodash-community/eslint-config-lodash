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

- Node.js v18 or later
- ESLint v9 or v10 for flat config
- ESLint v7.12.1 through v8 for legacy config
- A Node.js version supported by your ESLint version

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

### Flat config

Import the shareable config in your [`eslint.config.mjs`](https://eslint.org/docs/latest/use/configure/configuration-files).

```javascript
import lodash from 'eslint-config-lodash/flat'

export default [
  lodash
]
```

### Legacy config

Add `lodash` to the `extends` section of your [`.eslintrc` file](https://eslint.org/docs/latest/use/configure/configuration-files-deprecated).

If your package manager requires plugins to be installed directly for legacy config, install `eslint-plugin-lodash@^7.4.0` and `eslint-plugin-you-dont-need-lodash-underscore@^6.12.0` as dev dependencies.

JavaScript:

```javascript
module.exports = {
  extends: [
    'lodash'
    // add other rulesets here if needed
  ]
}
```

YAML:

```yaml
extends:
  - lodash
  # add other rulesets here if needed
```

JSON:

```jsonc
{
  "extends": [
    "lodash"
    // add other rulesets here if needed
  ]
}
```
