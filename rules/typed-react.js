import baseReactRules from './react.js';

export default {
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
