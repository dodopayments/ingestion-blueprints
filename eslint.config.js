import tseslint from '@typescript-eslint/eslint-plugin';

export default [
  { ignores: ['dist/**'] },
  ...tseslint.configs['flat/recommended'],
  {
    rules: {
      // Most uses are in exported types, where `unknown` would break callers
      '@typescript-eslint/no-explicit-any': 'warn'
    }
  }
];
