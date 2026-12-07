module.exports = {
  root: true,
  extends: '@react-native',
  ignorePatterns: ['node_modules/', 'android/', 'ios/', 'coverage/', '.yarn/'],
  rules: {
    // Keep logs out of the app; warn/error are allowed for real problems.
    'no-console': ['warn', { allow: ['warn', 'error'] }],
    // Styles belong in StyleSheet.create with theme tokens, not inline.
    'react-native/no-inline-styles': 'error',
    // Unused code is noise; prefix with _ when a param is intentionally unused.
    '@typescript-eslint/no-unused-vars': [
      'error',
      { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
    ],
    // `any` switches TypeScript off; use `unknown` and narrow instead.
    '@typescript-eslint/no-explicit-any': 'error',
    // Strict equality only.
    eqeqeq: ['error', 'always'],
  },
};
