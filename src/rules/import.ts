import type { Linter } from 'eslint';

const rules: Linter.RulesRecord = {
  // eslint-plugin-import-x rules - https://github.com/un-ts/eslint-plugin-import-x?tab=readme-ov-file#rules
  'import-x/first': 'error',
  'import-x/newline-after-import': 'error',
  'import-x/no-absolute-path': 'error',
  'import-x/no-duplicates': 'error',
  'import-x/no-empty-named-blocks': 'error',
  'import-x/no-mutable-exports': 'error',
  'import-x/no-unresolved': 'off',
  'import-x/order': [
    'error',
    {
      groups: ['builtin', 'external', 'parent', 'sibling', 'index', 'type'],
      sortTypesGroup: true,
      'newlines-between': 'never',
    },
  ],
};

export default rules;
