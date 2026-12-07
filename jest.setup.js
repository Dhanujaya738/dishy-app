/* global jest */
// Native modules don't exist in Node, so tests use these fakes (Session 5: mock what you don't control).

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);
