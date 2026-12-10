import { storage, StorageKeys } from '@/services/storage';

import { loadThemePreference, saveThemePreference } from '../themeStorage';

beforeEach(() => storage.clearAll());

describe('theme preference storage', () => {
  test('follows the phone setting until the user picks a theme', () => {
    expect(loadThemePreference()).toBe('system');
  });

  test('remembers the picked theme', () => {
    saveThemePreference('dark');
    expect(loadThemePreference()).toBe('dark');
  });

  test('ignores a broken saved value', () => {
    storage.set(StorageKeys.THEME, '"purple"');
    expect(loadThemePreference()).toBe('system');
  });
});
