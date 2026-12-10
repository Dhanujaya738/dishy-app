/* global jest */
// Native modules don't exist in Node, so tests use these fakes (Session 5: mock what you don't control).

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);

// MMKV switches to an in-memory store under Jest, but still imports the Nitro bridge.
jest.mock('react-native-nitro-modules', () => ({
  NitroModules: { createHybridObject: jest.fn() },
}));

// Keychain: an in-memory fake with the same API, so token code can be tested.
jest.mock('react-native-keychain', () => {
  const entries = new Map();
  return {
    ACCESSIBLE: { WHEN_UNLOCKED_THIS_DEVICE_ONLY: 'AccessibleWhenUnlockedThisDeviceOnly' },
    setGenericPassword: jest.fn(async (username, password, options = {}) => {
      entries.set(options.service ?? 'default', { username, password });
      return { service: options.service ?? 'default', storage: 'mock' };
    }),
    getGenericPassword: jest.fn(
      async (options = {}) => entries.get(options.service ?? 'default') ?? false,
    ),
    resetGenericPassword: jest.fn(async (options = {}) =>
      entries.delete(options.service ?? 'default'),
    ),
  };
});

// Reanimated ships its own test setup (animations finish instantly).
require('react-native-reanimated').setUpTests();

// Haptics: there is no motor in Node, so just record the calls.
jest.mock('react-native-haptic-feedback', () => ({
  __esModule: true,
  HapticFeedbackTypes: { impactLight: 'impactLight' },
  trigger: jest.fn(),
  default: { trigger: jest.fn() },
}));
