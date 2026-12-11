import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import srcFhEslint from '../src/index.ts';
import {
  createEslint,
  formatMessage,
  JS_FIXTURES,
  JSX_FIXTURES,
  TS_FIXTURES,
  TSX_FIXTURES,
  userTsBlock,
} from './helpers.ts';
import type { FullhausEslintConfig } from '../src/index.ts';

const distDir = path.join(import.meta.dirname, '..', 'dist');

// Resolved through the package's own `exports`, like a consumer would import it (requires `pnpm build`).
// A variable specifier keeps the type check independent from the build output.
const packageName = '@fullhaus/eslint-config';
const { default: distFhEslint } = await import(packageName) as { default: FullhausEslintConfig };

function listFiles(dir: string): string[] {
  return readdirSync(dir, { recursive: true, encoding: 'utf8' });
}

describe('dist', () => {
  it('resolves the package entry to dist', () => {
    assert.equal(import.meta.resolve(packageName), import.meta.resolve('../dist/index.js'));
  });

  it('ships a declaration file next to every module', () => {
    const files = listFiles(distDir);
    const modules = files.filter((file) => file.endsWith('.js'));

    assert.ok(modules.includes('index.js'), files.join(', '));

    for (const module of modules) {
      assert.ok(existsSync(path.join(distDir, module.replace(/\.js$/u, '.d.ts'))), `missing declaration for ${module}`);
    }
  });

  it('exposes the same configs and rules as the source', () => {
    assert.deepEqual(Object.keys(distFhEslint.configs), Object.keys(srcFhEslint.configs));
    assert.deepEqual(distFhEslint.rules, srcFhEslint.rules);

    for (const [name, config] of Object.entries(distFhEslint.configs)) {
      const srcConfig = srcFhEslint.configs[name as keyof FullhausEslintConfig['configs']];

      assert.deepEqual(config.map(({ name: blockName, files }) => ({ blockName, files })), srcConfig.map(({ name: blockName, files }) => ({ blockName, files })), name);
    }
  });

  it('lints the fixtures without messages', async () => {
    const eslint = createEslint([...distFhEslint.configs.default, ...distFhEslint.configs.typedReactConfig, userTsBlock]);
    const results = await eslint.lintFiles([...JS_FIXTURES, ...TS_FIXTURES, ...JSX_FIXTURES, ...TSX_FIXTURES]);

    assert.deepEqual(results.flatMap(({ messages }) => messages.map(formatMessage)), []);
  });
});
