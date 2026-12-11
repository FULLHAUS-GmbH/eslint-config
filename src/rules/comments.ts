import type { Linter } from 'eslint';

const rules: Linter.RulesRecord = {
  // ESLint comments - https://eslint-community.github.io/eslint-plugin-eslint-comments/
  '@eslint-community/eslint-comments/require-description': 'error',
};

export default rules;
