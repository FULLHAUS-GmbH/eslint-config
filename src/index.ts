import baseConfig from './configs/base.ts';
import commentsConfig from './configs/comments.ts';
import importConfig from './configs/import.ts';
import reactConfig from './configs/react.ts';
import stylisticConfig from './configs/stylistic.ts';
import typedReactConfig from './configs/typed-react.ts';
import typescriptConfig from './configs/typescript.ts';
import unicornConfig from './configs/unicorn.ts';
import baseRules from './rules/base.ts';
import commentsRules from './rules/comments.ts';
import importRules from './rules/import.ts';
import reactRules from './rules/react.ts';
import stylisticRules from './rules/stylistic.ts';
import typedReactRules from './rules/typed-react.ts';
import typescriptRules from './rules/typescript.ts';
import unicornRules from './rules/unicorn.ts';
import type { Linter } from 'eslint';

export interface FullhausEslintConfig {
  /**
   * Collection of configurations that set up all required settings and plugins out of the box
   */
  configs: {
    /**
     * Default configuration which combines these configurations:
     * - {@linkcode baseConfig}
     * - {@linkcode commentsConfig}
     * - {@linkcode stylisticConfig}
     * - {@linkcode typescriptConfig}
     * - {@linkcode unicornConfig}
     * - {@linkcode importConfig}
     */
    default: Linter.Config[];
    /**
     * JavaScript configuration which extends ESLint's recommended rules.
     */
    baseConfig: Linter.Config[];
    /**
     * Configuration for enforced descriptive comments for ESLint and TypeScript disables/ignores.
     */
    commentsConfig: Linter.Config[];
    /**
     * Configuration for React (JavaScript and TypeScript files, without type information).
     */
    reactConfig: Linter.Config[];
    /**
     * Configuration for enforced code style.
     */
    stylisticConfig: Linter.Config[];
    /**
     * Configuration for React while using TypeScript. Includes {@linkcode reactConfig} and adds type-aware rules for TypeScript files.
     */
    typedReactConfig: Linter.Config[];
    /**
     * Configuration for TypeScript files with type-aware linting.
     *
     * Set `languageOptions.parserOptions.tsconfigRootDir` in your own config.
     */
    typescriptConfig: Linter.Config[];
    /**
     * Configuration for modern and consistent JavaScript practices.
     */
    unicornConfig: Linter.Config[];
    /**
     * Configuration for best practices and code styles regarding imports.
     */
    importConfig: Linter.Config[];
  };
  /**
   * Collection of rules used for configuration
   */
  rules: {
    /**
     * Rules for basic ESLint
     * @see https://eslint.org/docs/latest/rules/
     */
    baseRules: Linter.RulesRecord;
    /**
     * Rules for ESLint comments
     * @see https://eslint-community.github.io/eslint-plugin-eslint-comments/
     */
    commentsRules: Linter.RulesRecord;
    /**
     * Rules for ESLint React and JSX code style
     * @see https://eslint-react.xyz/docs/rules/overview
     * @see https://eslint.style/rules
     */
    reactRules: Linter.RulesRecord;
    /**
     * Rules for ESLint Stylistic
     * @see https://eslint.style/rules
     */
    stylisticRules: Linter.RulesRecord;
    /**
     * {@linkcode reactRules} extended with type-aware rules for TypeScript files
     * @see https://eslint-react.xyz/docs/rules/overview
     * @see https://typescript-eslint.io/rules/
     */
    typedReactRules: Linter.RulesRecord;
    /**
     * Rules for typescript-eslint
     * @see https://typescript-eslint.io/rules/
     */
    typescriptRules: Linter.RulesRecord;
    /**
     * Rules for eslint-plugin-unicorn
     * @see https://github.com/sindresorhus/eslint-plugin-unicorn/tree/main?tab=readme-ov-file#rules
     */
    unicornRules: Linter.RulesRecord;
    /**
     * Rules for eslint-plugin-import-x
     * @see https://github.com/un-ts/eslint-plugin-import-x?tab=readme-ov-file#rules
     */
    importRules: Linter.RulesRecord;
  };
}

const fhEslint: FullhausEslintConfig = {
  configs: {
    default: [
      ...baseConfig,
      ...commentsConfig,
      ...stylisticConfig,
      ...typescriptConfig,
      ...unicornConfig,
      ...importConfig,
    ],
    baseConfig,
    commentsConfig,
    reactConfig,
    stylisticConfig,
    typedReactConfig,
    typescriptConfig,
    unicornConfig,
    importConfig,
  },
  rules: {
    baseRules,
    commentsRules,
    reactRules,
    stylisticRules,
    typedReactRules,
    typescriptRules,
    unicornRules,
    importRules,
  },
};

export default fhEslint;
