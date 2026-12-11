module.exports = {
  preset: '@react-native/jest-preset',
  // Swaps Reanimated's native parts for its own JS version under Jest.
  resolver: 'react-native-reanimated/jest/resolver',
  setupFiles: ['<rootDir>/jest.setup.js'],
  // Screen tests load navigation + Redux; the first test in a file can be slow on a cold cache.
  testTimeout: 15000,
  testPathIgnorePatterns: ['/node_modules/', '<rootDir>/e2e/'],
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|@react-native-vector-icons|@react-navigation|react-native-mmkv|react-native-nitro-modules|react-native-keychain|react-native-screens|react-native-reanimated|react-native-worklets|react-native-haptic-feedback|react-native-svg|react-native-qrcode-svg|@reduxjs|immer|redux|react-redux|redux-thunk|reselect|@redux-saga|redux-saga)/)',
  ],
  moduleNameMapper: {
    '\\.(ttf|otf|png|jpg|jpeg)$': '<rootDir>/test/fileMock.js',
  },
};
