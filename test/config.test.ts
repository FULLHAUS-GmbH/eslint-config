import assert from 'node:assert/strict';
import path from 'node:path';
import { describe, it } from 'node:test';
import fhEslint from '../src/index.ts';
import {
  createEslint,
  fixturesDir,
  formatMessage,
  JS_FIXTURES,
  JSX_FIXTURES,
  TS_FIXTURES,
  TSX_FIXTURES,
  userTsBlock,
} from './helpers.ts';
import type { Linter } from 'eslint';

const { configs } = fhEslint;

/**
 * Every preset combination must lint the (clean) fixtures without any message.
 */
const presetCases: { name: string; config: Linter.Config[]; files: string[] }[] = [
  {
    name: 'default',
    config: [...configs.default],
    files: [...JS_FIXTURES, ...TS_FIXTURES],
  },
  {
    name: 'default + reactConfig',
    config: [...configs.default, ...configs.reactConfig],
    files: [...JS_FIXTURES, ...TS_FIXTURES, ...JSX_FIXTURES, ...TSX_FIXTURES],
  },
  {
    name: 'default + typedReactConfig',
    config: [...configs.default, ...configs.typedReactConfig],
    files: [...JS_FIXTURES, ...TS_FIXTURES, ...JSX_FIXTURES, ...TSX_FIXTURES],
  },
  { name: 'baseConfig', config: [...configs.baseConfig], files: JS_FIXTURES },
  { name: 'commentsConfig', config: [...configs.commentsConfig], files: JS_FIXTURES },
  { name: 'stylisticConfig', config: [...configs.stylisticConfig], files: JS_FIXTURES },
  { name: 'unicornConfig', config: [...configs.unicornConfig], files: JS_FIXTURES },
  { name: 'importConfig', config: [...configs.importConfig], files: JS_FIXTURES },
  {
    name: 'typescriptConfig',
    config: [...configs.typescriptConfig],
    files: [...JS_FIXTURES, ...TS_FIXTURES],
  },
  {
    name: 'reactConfig',
    config: [...configs.reactConfig],
    files: [...JS_FIXTURES, ...JSX_FIXTURES],
  },
];

describe('presets lint clean fixtures without messages', () => {
  for (const { name, config, files } of presetCases) {
    describe(name, () => {
      const eslint = createEslint([...config, userTsBlock]);

      for (const file of files) {
        it(file, async () => {
          const [result] = await eslint.lintFiles([file]);

          assert.deepEqual(result.messages.map(formatMessage), []);
        });
      }
    });
  }
});

describe('rules are active', () => {
  const eslint = createEslint([...configs.default, userTsBlock]);

  async function ruleIdsFor(code: string, file: string): Promise<(string | null)[]> {
    const [result] = await eslint.lintText(code, { filePath: path.join(fixturesDir, file) });

    return result.messages.map(({ ruleId }) => ruleId);
  }

  it('reports stylistic violations', async () => {
    const ruleIds = await ruleIdsFor('const value = "x"\n\nexport { value };\n', 'inline.js');

    assert.ok(ruleIds.includes('@stylistic/quotes'), ruleIds.join(', '));
    assert.ok(ruleIds.includes('@stylistic/semi'), ruleIds.join(', '));
  });

  it('reports import order violations', async () => {
    const code = "import local from './local.js';\nimport external from 'external';\n\nexport { local, external };\n";
    const ruleIds = await ruleIdsFor(code, 'inline.js');

    assert.ok(ruleIds.some((ruleId) => ruleId?.endsWith('/order')), ruleIds.join(', '));
  });

  it('allows separate type and value imports from the same module', async () => {
    const code = "import { createUser } from './types';\nimport type { User } from './types';\n\nexport { createUser, type User };\n";
    const ruleIds = await ruleIdsFor(code, 'sample.ts');

    assert.ok(!ruleIds.includes('no-duplicate-imports'), ruleIds.join(', '));
    assert.ok(!ruleIds.includes('import-x/no-duplicates'), ruleIds.join(', '));
  });

  it('reports duplicate value imports', async () => {
    const code = "import { a } from 'external';\nimport { b } from 'external';\n\nexport { a, b };\n";
    const ruleIds = await ruleIdsFor(code, 'inline.js');

    assert.ok(ruleIds.includes('import-x/no-duplicates'), ruleIds.join(', '));
  });

  it('reports list style violations', async () => {
    const ruleIds = await ruleIdsFor('export const value = {a: 1};\nexport const list = [ 1 ];\n', 'inline.js');

    assert.equal(ruleIds.filter((ruleId) => ruleId === '@stylistic/list-style').length, 4, ruleIds.join(', '));
  });

  it('reports typescript rules on TS files', async () => {
    const ruleIds = await ruleIdsFor('export function getValue() {\n  return 1;\n}\n', 'sample.ts');

    assert.ok(ruleIds.includes('@typescript-eslint/explicit-function-return-type'), ruleIds.join(', '));
  });
});

describe('react rules are active', () => {
  async function ruleIdsFor(config: Linter.Config[], code: string, file: string): Promise<(string | null)[]> {
    const eslint = createEslint([...configs.default, ...config, userTsBlock]);
    const [result] = await eslint.lintText(code, { filePath: path.join(fixturesDir, file) });

    return result.messages.map(({ ruleId }) => ruleId);
  }

  it('reports react and JSX style violations in JSX files', async () => {
    const code = 'export function Submit() {\n  return <button disabled={true}></button>;\n}\n';
    const ruleIds = await ruleIdsFor(configs.reactConfig, code, 'component.jsx');

    assert.ok(ruleIds.includes('@eslint-react/dom-no-missing-button-type'), ruleIds.join(', '));
    assert.ok(ruleIds.includes('@stylistic/jsx-shorthand-boolean'), ruleIds.join(', '));
    assert.ok(ruleIds.includes('@stylistic/jsx-self-closing-comp'), ruleIds.join(', '));
  });

  it('reports type-aware react violations in TSX files', async () => {
    const code = [
      'export function Counter({ count }: { count: number }): JSX.Element {',
      '  return <div>{count && <span>{count}</span>}</div>;',
      '}',
      '',
    ].join('\n');
    const ruleIds = await ruleIdsFor(configs.typedReactConfig, code, 'component.tsx');

    assert.ok(ruleIds.includes('@eslint-react/no-leaked-conditional-rendering'), ruleIds.join(', '));
  });
});

describe('autofix output passes the config', () => {
  const config = [...configs.default, userTsBlock];

  async function fixAndLint(code: string, file: string): Promise<{ output: string; messages: string[] }> {
    const filePath = path.join(fixturesDir, file);
    const [fixed] = await createEslint(config, { fix: true }).lintText(code, { filePath });
    const output = fixed?.output ?? code;
    const [result] = await createEslint(config).lintText(output, { filePath });

    return { output, messages: result?.messages.map(formatMessage) ?? [] };
  }

  it('keeps grouped switch cases valid', async () => {
    const code = [
      'export function classify(value: number): string {',
      '  let result: string;',
      '',
      '  switch (value) {',
      '    case 1:',
      '    case 2:',
      "      result = 'low';",
      '      break;',
      '    default:',
      "      result = 'high';",
      '  }',
      '',
      '  return result;',
      '}',
      '',
    ].join('\n');
    const { output, messages } = await fixAndLint(code, 'sample.ts');

    assert.match(output, /case 1:\n {4}case 2:/u);
    assert.deepEqual(messages, []);
  });

  it('keeps fixed type imports valid', async () => {
    const code = "import { User, createUser } from './types';\n\nexport function make(user: User): User {\n  return createUser(user);\n}\n";
    const { output, messages } = await fixAndLint(code, 'sample.ts');

    assert.match(output, /import type \{ User \}/u);
    assert.deepEqual(messages, []);
  });
});

describe('typescript parser options', () => {
  it('keeps a user-supplied tsconfigRootDir regardless of block order', async () => {
    const userDir = path.join(fixturesDir, 'user-root');
    const eslint = createEslint([
      {
        languageOptions: {
          parserOptions: {
            tsconfigRootDir: userDir,
          },
        },
      },
      ...configs.default,
    ]);
    const config = await eslint.calculateConfigForFile(path.join(fixturesDir, 'sample.ts')) as Linter.Config | undefined;
    const parserOptions = config?.languageOptions?.parserOptions as Linter.ParserOptions | undefined;

    assert.equal(parserOptions?.tsconfigRootDir, userDir);
  });

  it('allows unscoped @typescript-eslint rule overrides on JS files', async () => {
    const eslint = createEslint([
      ...configs.default,
      userTsBlock,
      {
        rules: {
          '@typescript-eslint/no-explicit-any': 'error',
        },
      },
    ]);
    const [result] = await eslint.lintFiles(['sample.js']);

    assert.deepEqual(result.messages.map(formatMessage), []);
  });
});
