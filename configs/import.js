import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';
import { importX } from 'eslint-plugin-import-x';
import { TS_FILES } from '../globs.js';
import rules from '../rules/import.js';

// The typescript preset registers the legacy resolver by name; the resolver-next instance below replaces it
const typescriptSettings = { ...importX.flatConfigs.typescript.settings };

delete typescriptSettings['import-x/resolver'];

export default [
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
