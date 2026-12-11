import { configs as tsConfigs } from 'typescript-eslint';
import { TS_FILES } from '../globs.js';
import rules from '../rules/typed-react.js';
import reactConfig from './react.js';

export default [
  ...reactConfig,
  {
    name: 'fullhaus/typed-react/rules',
    files: TS_FILES,
    plugins: tsConfigs.base.plugins,
    rules: rules,
  },
];
