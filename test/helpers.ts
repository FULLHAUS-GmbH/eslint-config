import path from 'node:path';
import { ESLint } from 'eslint';
import type { Linter } from 'eslint';

export const fixturesDir = path.join(import.meta.dirname, 'fixtures');

export const JS_FIXTURES = ['sample.js', 'sample.mjs', 'sample.cjs'];
export const TS_FIXTURES = ['sample.ts'];
export const JSX_FIXTURES = ['component.jsx'];
export const TSX_FIXTURES = ['component.tsx'];

/**
 * The block consumers are expected to add after the presets for type-aware linting.
 */
export const userTsBlock: Linter.Config = {
  languageOptions: {
    parserOptions: {
      tsconfigRootDir: fixturesDir,
    },
  },
};

export function createEslint(config: Linter.Config[], options: ESLint.Options = {}): ESLint {
  return new ESLint({
    ...options,
    cwd: fixturesDir,
    overrideConfigFile: true,
    overrideConfig: config,
  });
}

export function formatMessage({ ruleId, line, column, message }: Linter.LintMessage): string {
  return `${ruleId ?? 'fatal'} (${line}:${column}): ${message}`;
}
