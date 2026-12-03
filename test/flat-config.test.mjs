import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ESLint } from 'eslint'
import lodash from 'eslint-config-lodash/flat'

test('runs both plugin presets with the shareable rule overrides', async () => {
  const eslint = new ESLint({
    overrideConfigFile: true,
    overrideConfig: [lodash]
  })
  const [result] = await eslint.lintText(
    "import _ from 'lodash'\n" +
    "const key = 'name'\n" +
    "_.get({}, ['profile', key])\n" +
    '_.map([], value => value.trim())\n' +
    "_.indexOf([], 'value')\n"
  )

  const messagesByRule = new Map(result.messages.map(message => [message.ruleId, message]))
  assert.ok(messagesByRule.get('lodash/path-style')?.fix?.text.includes('key'))
  assert.ok(messagesByRule.has('lodash/prefer-invoke-map'))
  assert.ok(messagesByRule.has('you-dont-need-lodash-underscore/index-of'))

  const { rules } = await eslint.calculateConfigForFile('example.js')
  for (const rule of ['prefer-is-nil', 'prefer-lodash-chain', 'prefer-lodash-method', 'prefer-lodash-typecheck']) {
    assert.equal(rules[`lodash/${rule}`][0], 0)
  }
})

test('supports re-enabling Lodash rules that use the old context API', async () => {
  const eslint = new ESLint({
    overrideConfigFile: true,
    overrideConfig: [
      lodash,
      {
        rules: {
          'lodash/prefer-lodash-method': 'error',
          'lodash/prefer-lodash-typecheck': 'error'
        }
      }
    ]
  })
  const [result] = await eslint.lintText(
    "const value = ' foo '\n" +
    "typeof value === 'undefined'\n" +
    "const trimmed = (' foo ').trim()\n"
  )

  const reportedRules = new Set(result.messages.map(message => message.ruleId))
  assert.ok(reportedRules.has('lodash/prefer-lodash-method'))
  assert.ok(reportedRules.has('lodash/prefer-lodash-typecheck'))
})
