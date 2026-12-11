import baseReactRules from './react.ts';
import type { Linter } from 'eslint';

const rules: Linter.RulesRecord = {
  ...baseReactRules,

  // Type-aware rules
  '@eslint-react/no-leaked-conditional-rendering': 'error',

  // Overrides
  '@typescript-eslint/no-misused-promises': [
    'error',
    {
      'checksVoidReturn': {
        'attributes': false,
      },
    },
  ],
};

export default rules;
