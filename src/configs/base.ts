import eslintJs from '@eslint/js';
import rules from '../rules/base.ts';
import type { Linter } from 'eslint';

const config: Linter.Config[] = [
  eslintJs.configs.recommended,
  {
    rules: rules,
  },
];

export default config;
