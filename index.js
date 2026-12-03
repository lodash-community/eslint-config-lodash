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
    // Conflicts with you-dont-need-lodash-underscore/is-nil.
    'lodash/prefer-is-nil': 'off',
    // Conflicts with you-dont-need-lodash-underscore/map.
    'lodash/prefer-lodash-chain': 'off',
    // Conflicts with you-dont-need-lodash-underscore/map and
    // you-dont-need-lodash-underscore/keys.
    'lodash/prefer-lodash-method': 'off',
    // Conflicts with you-dont-need-lodash-underscore/is-function and
    // you-dont-need-lodash-underscore/is-string.
    'lodash/prefer-lodash-typecheck': 'off'
  }
}
