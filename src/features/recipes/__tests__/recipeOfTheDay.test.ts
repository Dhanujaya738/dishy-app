import { storage } from '@/services/storage';

import { loadTodaysPick, saveTodaysPick, toDateKey } from '../utils/recipeOfTheDay';

const morning = new Date(2026, 11, 9, 8, 0);
const evening = new Date(2026, 11, 9, 22, 30);
const tomorrow = new Date(2026, 11, 10, 7, 0);

beforeEach(() => storage.clearAll());

describe('recipe of the day', () => {
  it('formats the local date with leading zeros', () => {
    expect(toDateKey(new Date(2026, 0, 5))).toBe('2026-01-05');
  });

  it('has no pick before one is saved', () => {
    expect(loadTodaysPick(morning)).toBeNull();
  });

  it('keeps the same recipe for the whole day', () => {
    saveTodaysPick('52772', morning);
    expect(loadTodaysPick(evening)).toBe('52772');
  });

  it('forgets the pick the next day so a new recipe is chosen', () => {
    saveTodaysPick('52772', morning);
    expect(loadTodaysPick(tomorrow)).toBeNull();
  });
});
