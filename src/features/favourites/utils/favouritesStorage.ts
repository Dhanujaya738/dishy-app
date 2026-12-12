import type { RecipeSummary } from '@/features/recipes/types';
import { favouritesKeyFor, readJson, removeKey, StorageKeys, writeJson } from '@/services/storage';

const isStringOrNull = (value: unknown): value is string | null =>
  value === null || typeof value === 'string';

export function isRecipeSummary(value: unknown): value is RecipeSummary {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === 'string' &&
    item.id.length > 0 &&
    typeof item.name === 'string' &&
    isStringOrNull(item.imageUrl) &&
    isStringOrNull(item.category)
  );
}

const isArray = (value: unknown): value is unknown[] => Array.isArray(value);

/**
 * Reads one account's saved favourites. Stored data is never trusted: broken
 * entries and duplicates are dropped instead of crashing the app.
 * Favourites saved before they were per account move to the first account
 * that signs in, so nobody loses their list after the update.
 */
export function loadFavourites(userId: number): RecipeSummary[] {
  let stored = readJson(favouritesKeyFor(userId), isArray);
  if (!stored) {
    stored = readJson(StorageKeys.FAVOURITES, isArray) ?? [];
    if (stored.length > 0) {
      writeJson(favouritesKeyFor(userId), stored);
    }
    removeKey(StorageKeys.FAVOURITES);
  }
  const seen = new Set<string>();
  return stored.filter((item): item is RecipeSummary => {
    if (!isRecipeSummary(item) || seen.has(item.id)) {
      return false;
    }
    seen.add(item.id);
    return true;
  });
}

export function saveFavourites(userId: number, items: RecipeSummary[]): void {
  writeJson(favouritesKeyFor(userId), items);
}
