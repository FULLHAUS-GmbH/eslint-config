import { plugin as tsPlugin } from 'typescript-eslint';
import { TS_FILES } from '../globs.ts';
import rules from '../rules/typed-react.ts';
import reactConfig from './react.ts';
import type { Linter } from 'eslint';

const config: Linter.Config[] = [
  ...reactConfig,
  {
    name: 'fullhaus/typed-react/rules',
    files: TS_FILES,
    plugins: {
      '@typescript-eslint': tsPlugin,
    },
    rules: rules,
  },
];

export default config;
