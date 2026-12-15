import type { Linter } from 'eslint';

const rules: Linter.RulesRecord = {
  // eslint-plugin-unicorn rules - https://github.com/sindresorhus/eslint-plugin-unicorn
  'unicorn/numeric-separators-style': 'error',
  'unicorn/prefer-node-protocol': 'error',
};

export default rules;
