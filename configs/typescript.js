import { configs } from 'typescript-eslint';
import { TS_FILES } from '../globs.js';
import tsRules from '../rules/typescript.js';

/**
 * Both presets start with the same base and eslint-recommended entries, deduplicate them by name.
 */
const presetConfigs = [
  ...new Map(
    [...configs.recommendedTypeChecked, ...configs.stylisticTypeChecked]
      .map((config) => [config.name, config]),
  ).values(),
];

export default [
  {
    // Registered for every file, so user overrides of `@typescript-eslint/*` rules without `files` don't fail on JS files
    name: 'fullhaus/typescript/plugin',
    plugins: configs.base.plugins,
  },
  ...presetConfigs.map((config) => ({
    ...config,
    files: TS_FILES,
  })),
  {
    // tsconfigRootDir is intentionally not set, consumers provide it in their own config
    name: 'fullhaus/typescript/parser-options',
    files: TS_FILES,
    languageOptions: {
      parserOptions: {
        projectService: true,
      },
    },
  },
  {
    name: 'fullhaus/typescript/rules',
    files: TS_FILES,
    rules: tsRules,
  },
];
