import eslintReact from '@eslint-react/eslint-plugin';
import stylistic from '@stylistic/eslint-plugin';
import { JS_FILES, TS_FILES } from '../globs.js';
import rules from '../rules/react.js';

export default [
  {
    ...eslintReact.configs.recommended,
    files: [...JS_FILES, ...TS_FILES],
  },
  {
    name: 'fullhaus/react/rules',
    files: [...JS_FILES, ...TS_FILES],
    plugins: {
      '@stylistic': stylistic,
    },
    rules: rules,
  },
];
