import { createMMKV } from 'react-native-mmkv';

/**
 * Fast, synchronous key-value storage for everyday app data that is not
 * secret (profile, favourites, settings). Secrets go in secureStorage.ts.
 */
export const storage = createMMKV({ id: 'dishy' });

/** Every key in one place: no typo'd strings scattered around (Session 3). */
export const StorageKeys = {
  USER: 'auth.user',
  THEME: 'settings.theme',
  /** Old shared favourites list, from before favourites were saved per account. */
  FAVOURITES: 'favourites',
  RECIPE_OF_THE_DAY: 'recipes.recipeOfTheDay',
} as const;

/** Each account keeps its own favourites, so a second person on the phone sees only theirs. */
export const favouritesKeyFor = (userId: number) => `favourites.${userId}` as const;

export type StorageKey =
  | (typeof StorageKeys)[keyof typeof StorageKeys]
  | ReturnType<typeof favouritesKeyFor>;

/**
 * Reads JSON and checks its shape. Stored data can be old or corrupted,
 * so it is never trusted blindly (Session 3: "never trust stored data").
 */
export function readJson<T>(key: StorageKey, isValid: (value: unknown) => value is T): T | null {
  const raw = storage.getString(key);
  if (!raw) {
    return null;
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    return isValid(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function writeJson(key: StorageKey, value: unknown): void {
  storage.set(key, JSON.stringify(value));
}

export function removeKey(key: StorageKey): void {
  storage.remove(key);
}
