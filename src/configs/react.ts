import eslintReact from '@eslint-react/eslint-plugin';
import stylistic from '@stylistic/eslint-plugin';
import { JS_FILES, TS_FILES } from '../globs.ts';
import rules from '../rules/react.ts';
import type { Linter } from 'eslint';

const config: Linter.Config[] = [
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

export default config;
