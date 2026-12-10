import { readJson, StorageKeys, writeJson } from '@/services/storage';

import type { ThemePreference } from './ThemeProvider';

const isThemePreference = (value: unknown): value is ThemePreference =>
  value === 'light' || value === 'dark' || value === 'system';

/** The theme picked on the Profile screen, or 'system' if none was saved (or it is broken). */
export function loadThemePreference(): ThemePreference {
  return readJson(StorageKeys.THEME, isThemePreference) ?? 'system';
}

export function saveThemePreference(preference: ThemePreference): void {
  writeJson(StorageKeys.THEME, preference);
}
