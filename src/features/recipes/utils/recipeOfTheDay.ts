import { readJson, StorageKeys, writeJson } from '@/services/storage';

type SavedPick = { date: string; id: string };

function isSavedPick(value: unknown): value is SavedPick {
  return (
    typeof value === 'object' &&
    value !== null &&
    typeof (value as SavedPick).date === 'string' &&
    typeof (value as SavedPick).id === 'string'
  );
}

/** Local calendar day, e.g. "2026-12-09". Uses the phone's time zone, not UTC. */
export function toDateKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

/** Today's saved recipe id, or null if none was picked yet today. */
export function loadTodaysPick(today: Date = new Date()): string | null {
  const saved = readJson(StorageKeys.RECIPE_OF_THE_DAY, isSavedPick);
  return saved && saved.date === toDateKey(today) ? saved.id : null;
}

export function saveTodaysPick(id: string, today: Date = new Date()): void {
  writeJson(StorageKeys.RECIPE_OF_THE_DAY, { date: toDateKey(today), id });
}
