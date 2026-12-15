import stylistic from '@stylistic/eslint-plugin';
import rules from '../rules/stylistic.ts';
import type { Linter } from 'eslint';

const config: Linter.Config[] = [
  {
    plugins: {
      '@stylistic': stylistic,
    },
    rules: rules,
  },
];

export default config;
