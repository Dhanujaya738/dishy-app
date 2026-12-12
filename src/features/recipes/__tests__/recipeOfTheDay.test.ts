import { FEATURED_RECIPE_IDS, featuredRecipeId, toDateKey } from '../utils/recipeOfTheDay';

const morning = new Date(2026, 11, 9, 0, 5);
const evening = new Date(2026, 11, 9, 23, 55);
const tomorrow = new Date(2026, 11, 10, 7, 0);

describe('recipe of the day', () => {
  it('formats the local date with leading zeros', () => {
    expect(toDateKey(new Date(2026, 0, 5))).toBe('2026-01-05');
  });

  it('is always one of the hand-picked cover recipes', () => {
    expect(FEATURED_RECIPE_IDS).toContain(featuredRecipeId(morning));
  });

  it('keeps the same recipe for the whole day', () => {
    expect(featuredRecipeId(evening)).toBe(featuredRecipeId(morning));
  });

  it('moves on to the next recipe the next day', () => {
    expect(featuredRecipeId(tomorrow)).not.toBe(featuredRecipeId(morning));
  });

  it('shows every cover recipe before repeating', () => {
    const days = FEATURED_RECIPE_IDS.length;
    const seen = new Set(
      Array.from({ length: days }, (_, i) => featuredRecipeId(new Date(2026, 11, 1 + i, 12))),
    );
    expect(seen.size).toBe(days);
  });
});
