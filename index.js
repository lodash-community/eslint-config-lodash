import { fixupPluginRules } from '@eslint/compat'
import lodashPlugin from 'eslint-plugin-lodash'
import youDontNeedLodashUnderscore from 'eslint-plugin-you-dont-need-lodash-underscore'

export const lodash = {
  name: 'eslint-config-lodash',
  plugins: {
    // Some Lodash rules still call context.getSourceCode(), which ESLint 10 removed.
    lodash: fixupPluginRules(lodashPlugin),
    'you-dont-need-lodash-underscore': youDontNeedLodashUnderscore
  },
  rules: {
    ...lodashPlugin.configs.recommended.rules,
    ...youDontNeedLodashUnderscore.configs.compatible.rules,
    // Avoid importing a Lodash helper solely for a nullish check.
    'lodash/prefer-is-nil': 'off',
    // Avoid wrapping the remaining array operations just to keep a chain in Lodash.
    'lodash/prefer-lodash-chain': 'off',
    // Avoid extra Lodash calls for operations JavaScript already provides.
    'lodash/prefer-lodash-method': 'off',
    // Preserve native type-check semantics, such as how typeof treats boxed primitives.
    'lodash/prefer-lodash-typecheck': 'off'
  }
}
