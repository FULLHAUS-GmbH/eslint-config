import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';
import { importX } from 'eslint-plugin-import-x';
import { TS_FILES } from '../globs.ts';
import rules from '../rules/import.ts';
import type { Linter } from 'eslint';

// The typescript preset registers the legacy resolver by name; the resolver-next instance below replaces it
const typescriptSettings = { ...importX.flatConfigs.typescript.settings };

delete typescriptSettings['import-x/resolver'];

const config: Linter.Config[] = [
  importX.flatConfigs.recommended,
  {
    settings: {
      ...typescriptSettings,
      'import-x/resolver-next': [createTypeScriptImportResolver()],
    },
  },
  {
    files: TS_FILES,
    rules: importX.flatConfigs.typescript.rules,
  },
  {
    rules: rules,
  },
];

export default config;
