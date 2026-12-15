import type { Linter } from 'eslint';

const rules: Linter.RulesRecord = {
  // typescript-eslint rules - https://typescript-eslint.io/rules/
  '@typescript-eslint/consistent-type-imports': 'error',
  '@typescript-eslint/explicit-function-return-type': 'error',
  '@typescript-eslint/no-explicit-any': 'off',
  '@typescript-eslint/no-import-type-side-effects': 'error',
  '@typescript-eslint/no-unsafe-call': 'off',
  '@typescript-eslint/no-unsafe-return': 'off',
  '@typescript-eslint/prefer-promise-reject-errors': 'off',
};

export default rules;
