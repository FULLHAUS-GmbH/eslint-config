import { recommended } from '@eslint-community/eslint-plugin-eslint-comments/configs';
import rules from '../rules/comments.ts';
import type { Linter } from 'eslint';

const config: Linter.Config[] = [
  recommended,
  {
    rules: rules,
  },
];

export default config;
