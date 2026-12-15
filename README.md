# FULLHAUS ESLint configuration

This repository contains the ESLint configuration used for projects maintained by [**FULL**HAUS](https://www.fullhaus.de/). It provides
a comprehensive set of ESLint rules configurations for modern flat setups (ESLint v10+).

## Installation

You can install the **FULL**HAUS ESLint configuration using a package manager of your choice:
```shell
pnpm add @fullhaus/eslint-config eslint typescript --save-dev
```

`eslint` (v10.4+) and `typescript` (v5.0 – v6.0) are peer dependencies and need to be installed in your project.
The package ships ES modules with TypeScript declarations, so `eslint.config.js` (or `eslint.config.ts`) gets full type information.

## Usage

### Flat config

For projects using the [flat configuration](https://eslint.org/docs/latest/use/configure/configuration-files), you can use following setup:

```js
import fhEslint from '@fullhaus/eslint-config';

export default [
  ...fhEslint.configs.default,
  {
    languageOptions: {
      parserOptions: {
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
];
```

The TypeScript configuration uses type-aware linting via the [project service](https://typescript-eslint.io/packages/parser#projectservice) and only applies to
TypeScript files (`.ts`, `.mts`, `.cts`, `.tsx`). It intentionally does not set `tsconfigRootDir`, since only your project knows its root directory.
Add it in your own config as shown above, so the nearest `tsconfig.json` can be resolved reliably.

> [!WARNING]
> The TypeScript config includes the [`prefer-nullish-coalescing`](https://typescript-eslint.io/rules/prefer-nullish-coalescing) rule which requires [`strictNullChecks`](https://www.typescriptlang.org/tsconfig#strictNullChecks) to be enabled in your `tsconfig.json`

### Legacy config

This package no longer supports legacy ESLint (v8) configurations. If you still rely on the legacy setup, you can use [`@fullhaus/eslint-config@0.1.1`](https://github.com/FULLHAUS-GmbH/eslint-config/tree/v0.1.1), but note that its rules are no longer maintained or up to date.

### Custom Configurations

In case your project requires specific configurations (for example, a JavaScript-only codebase or just stylistic rules), you can selectively extend the configurations you need.

```js
import fhEslint from '@fullhaus/eslint-config';

export default [
  ...fhEslint.configs.baseConfig, // js only
  ...fhEslint.configs.stylisticConfig, // stylistic only
];
```

### React

For React projects, you can extend your ESLint configuration with React-specific rules.

```js
import fhEslint from '@fullhaus/eslint-config';

export default [
  ...fhEslint.configs.default,
  ...fhEslint.configs.reactConfig,
  // or when using React with TypeScript:
  ...fhEslint.configs.typedReactConfig,
];
```

The React configurations are based on [ESLint React](https://eslint-react.xyz/) (`@eslint-react/*` rules) and
[ESLint Stylistic](https://eslint.style/) JSX rules (`@stylistic/jsx-*`).

- `reactConfig` applies to JavaScript and TypeScript files and does not require type information.
- `typedReactConfig` includes `reactConfig` and adds type-aware rules for TypeScript files. Use it together with `default` (or `typescriptConfig`).

### Frameworks
Frameworks (like Next.js) come with their own ESLint configuration. Since the React configurations of this package use the
`@eslint-react` plugin namespace, they can be combined with framework configurations that register `eslint-plugin-react`
without plugin conflicts. Here’s an example setup for a Next.js project:

```js
// example using next.js
import nextVitals from 'eslint-config-next/core-web-vitals';
import fhEslint from '@fullhaus/eslint-config';

export default [
  ...nextVitals,
  ...fhEslint.configs.default,
  ...fhEslint.configs.typedReactConfig,
  {
    languageOptions: {
      parserOptions: {
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
];
```
> [!NOTE]
> Make sure the framework configuration supports ESLint v10. Rules that are covered by both configurations may report the same issue twice,
> disable the duplicate in your own config if needed.

## Available Configurations and Rules
The **FULL**HAUS ESLint Configuration package provides a modular set of configurations and rules designed to accommodate different project needs. Below is a list of the available options:

### Configurations
| Config             | Description                                                                     |
|--------------------|---------------------------------------------------------------------------------|
| `default`          | The full recommended configuration                                              |
| `baseConfig`       | JavaScript-focused configuration                                                |
| `commentsConfig`   | Enforces descriptions for ESLint directive comments                             |
| `stylisticConfig`  | Stylistic rules for code consistency                                            |
| `reactConfig`      | React and JSX rules (JavaScript and TypeScript files, without type information) |
| `typedReactConfig` | `reactConfig` plus type-aware React rules for TypeScript files                  |
| `typescriptConfig` | Type-aware TypeScript configuration, applied to TypeScript files only           |
| `unicornConfig`    | Opinionated JS code style configuration                                         |
| `importConfig`     | Best practice imports (`eslint-plugin-import-x`)                                |

### Rules
| Rule Name         | Description                      |
|-------------------|----------------------------------|
| `baseRules`       | Rules for JavaScript             |
| `commentsRules`   | Rules for ESLint comments        |
| `reactRules`      | Rules for React and JSX styling  |
| `stylisticRules`  | Rules for code styling           |
| `typedReactRules` | Rules for React using TypeScript |
| `typescriptRules` | Rules for TypeScript             |
| `unicornRules`    | Rules for extended code styles   |
| `importRules`     | Rules for best practice imports  |

Feel free to mix and match these configurations and rules to best suit your project’s requirements.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
