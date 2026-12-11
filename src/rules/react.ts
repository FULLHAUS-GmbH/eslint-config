import type { Linter } from 'eslint';

const rules: Linter.RulesRecord = {
  // ESLint React rules - https://eslint-react.xyz/docs/rules/overview
  '@eslint-react/dom-no-dangerously-set-innerhtml': 'error',
  '@eslint-react/dom-no-missing-button-type': 'error',
  '@eslint-react/dom-no-script-url': 'error',
  '@eslint-react/dom-no-void-elements-with-children': 'error',
  '@eslint-react/jsx-no-namespace': 'error',
  '@eslint-react/jsx-no-useless-fragment': 'error',
  '@eslint-react/no-nested-component-definitions': 'error',
  '@eslint-react/no-unstable-context-value': 'error',
  '@eslint-react/use-state': 'error',

  // ESLint Stylistic JSX rules - https://eslint.style/rules
  '@stylistic/jsx-closing-bracket-location': 'error',
  '@stylistic/jsx-closing-tag-location': 'error',
  '@stylistic/jsx-curly-brace-presence': [
    'error',
    { props: 'never' },
  ],
  '@stylistic/jsx-curly-newline': 'error',
  '@stylistic/jsx-pascal-case': 'error',
  '@stylistic/jsx-self-closing-comp': 'error',
  '@stylistic/jsx-shorthand-boolean': 'error',
  '@stylistic/jsx-tag-spacing': [
    'error',
    {
      beforeSelfClosing: 'always',
      afterOpening: 'never',
      beforeClosing: 'never',
    },
  ],
  '@stylistic/jsx-wrap-multilines': 'error',
};

export default rules;
