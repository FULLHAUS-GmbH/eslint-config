import { recommended } from '@eslint-community/eslint-plugin-eslint-comments/configs';
import rules from '../rules/comments.js';

export default [
  recommended,
  {
    rules: rules,
  },
];
