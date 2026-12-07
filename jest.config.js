module.exports = {
  preset: '@react-native/jest-preset',
  setupFiles: ['<rootDir>/jest.setup.js'],
  testPathIgnorePatterns: ['/node_modules/', '<rootDir>/e2e/'],
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|@react-native-vector-icons)/)',
  ],
  moduleNameMapper: {
    '\\.(ttf|otf|png|jpg|jpeg)$': '<rootDir>/test/fileMock.js',
  },
};
