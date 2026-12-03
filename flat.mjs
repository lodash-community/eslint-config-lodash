import lodash from 'eslint-plugin-lodash'
import youDontNeedLodashUnderscore from 'eslint-plugin-you-dont-need-lodash-underscore'
import legacyConfig from './index.js'

/**
 * Restores the rule context methods that Lodash plugin v7 still uses.
 * @param {import('eslint').Rule.RuleModule} rule - A rule using the old context API.
 * @returns {import('eslint').Rule.RuleModule} The rule with a compatible context.
 */
function adaptRule (rule) {
  return {
    ...rule,
    create (context) {
      const { sourceCode } = context
      let currentNode = sourceCode.ast
      const compatibleContext = Object.create(context, {
        getDeclaredVariables: { value: node => sourceCode.getDeclaredVariables(node) },
        getScope: { value: () => sourceCode.getScope(currentNode) },
        getSourceCode: { value: () => sourceCode }
      })

      return Object.fromEntries(
        Object.entries(rule.create(compatibleContext)).map(([selector, visit]) => [
          selector,
          node => {
            currentNode = node
            return visit(node)
          }
        ])
      )
    }
  }
}

export default {
  name: 'eslint-config-lodash',
  plugins: {
    lodash: {
      ...lodash,
      rules: {
        ...lodash.rules,
        'path-style': adaptRule(lodash.rules['path-style']),
        'prefer-invoke-map': adaptRule(lodash.rules['prefer-invoke-map']),
        'prefer-lodash-method': adaptRule(lodash.rules['prefer-lodash-method']),
        'prefer-lodash-typecheck': adaptRule(lodash.rules['prefer-lodash-typecheck'])
      }
    },
    'you-dont-need-lodash-underscore': youDontNeedLodashUnderscore
  },
  rules: {
    ...lodash.configs.recommended.rules,
    ...youDontNeedLodashUnderscore.configs.compatible.rules,
    ...legacyConfig.rules
  }
}
