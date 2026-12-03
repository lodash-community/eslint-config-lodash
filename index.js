import { fixupPluginRules } from '@eslint/compat'
import lodash from 'eslint-plugin-lodash'
import youDontNeedLodashUnderscore from 'eslint-plugin-you-dont-need-lodash-underscore'

export default {
  name: 'eslint-config-lodash',
  plugins: {
    // Some Lodash rules still call context.getSourceCode(), which ESLint 10 removed.
    lodash: fixupPluginRules(lodash),
    'you-dont-need-lodash-underscore': youDontNeedLodashUnderscore
  },
  rules: {
    ...lodash.configs.recommended.rules,
    ...youDontNeedLodashUnderscore.configs.compatible.rules,
    'lodash/prefer-is-nil': 'off',
    'lodash/prefer-lodash-chain': 'off',
    'lodash/prefer-lodash-method': 'off',
    'lodash/prefer-lodash-typecheck': 'off'
  }
}
