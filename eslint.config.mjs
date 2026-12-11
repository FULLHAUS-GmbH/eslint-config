import globals from 'globals';
import fhEslint from './src/index.ts';

/** @type { import('eslint').Linter.Config[] } */
export default [
  {
    ignores: ['dist/**', 'test/fixtures/**'],
  },
  ...fhEslint.configs.default,
  {
    languageOptions: {
      ecmaVersion: 'latest',
      globals: {
        ...globals.node,
      },
      parserOptions: {
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    files: ['test/**/*.ts'],
    rules: {
      // node:test's describe/it return promises that the runner handles
      '@typescript-eslint/no-floating-promises': [
        'error',
        {
          allowForKnownSafeCalls: [
            { from: 'package', package: 'node:test', name: ['describe', 'it'] },
          ],
        },
      ],
    },
  },
];
