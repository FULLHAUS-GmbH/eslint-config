import eslintPluginUnicorn from 'eslint-plugin-unicorn';
import rules from '../rules/unicorn.ts';
import type { Linter } from 'eslint';

const config: Linter.Config[] = [
  {
    plugins: {
      'unicorn': eslintPluginUnicorn,
    },
    rules: rules,
  },
];

export default config;
