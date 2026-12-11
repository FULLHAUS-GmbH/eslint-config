import type { Linter } from 'eslint';

const rules: Linter.RulesRecord = {
  // ESLint rules - https://eslint.org/docs/latest/rules/
  'curly': 'error',
  'eqeqeq': [
    'error',
    'always',
    {
      'null': 'ignore',
    },
  ],
  'no-console': 'error',
  'no-extra-boolean-cast': 'off',
  'no-lonely-if': 'error',
  'no-prototype-builtins': 'off',
  'no-self-compare': 'error',
};

export default rules;
