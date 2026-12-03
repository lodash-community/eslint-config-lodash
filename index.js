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
    // Allow explicit null and undefined checks. See issue #20.
    'lodash/prefer-is-nil': 'off',
    // Allow chains that mix Lodash and native methods.
    'lodash/prefer-lodash-chain': 'off',
    // Allow native methods such as Array.prototype.map and Object.keys.
    'lodash/prefer-lodash-method': 'off',
    // Allow type checks with typeof and instanceof.
    'lodash/prefer-lodash-typecheck': 'off'
  }
}
