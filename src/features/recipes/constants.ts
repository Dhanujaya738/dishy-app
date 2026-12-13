/** Every word the recipe screens show, in one place. */

/** Category selected when Home first opens. */
export const DEFAULT_CATEGORY = 'Chicken';

/** Grid columns: 2 on phones, 3 on tablets (Session 4: responsive layouts). */
export const GRID_COLUMNS = { phone: 2, tablet: 3 } as const;

export const RECIPES_TEXT = {
  homeQuestion: 'What are we cooking today?',
  recipeOfTheDay: 'Recipe of the day',
  tapToCook: 'Tap to cook',
  popularIn: (category: string) => `Popular in ${category}`,
  recipeCount: (count: number) => (count === 1 ? '1 recipe' : `${count} recipes`),
  // No "(0)": the empty state underneath already says nothing was found.
  resultsFor: (query: string, count: number) =>
    count > 0 ? `Results for "${query}" (${count})` : `Results for "${query}"`,
  noResultsTitle: 'No recipes found',
  noResultsMessage: (query: string) =>
    `Nothing matches "${query}". Try a simpler word like "chicken" or "cake".`,
  clearSearch: 'Clear search',
  emptyCategoryTitle: 'Nothing here yet',
  emptyCategoryMessage: 'This category has no recipes right now. Try another one.',
  notFoundTitle: "We couldn't find that recipe",
  notFoundMessage: 'It may have been removed. Plenty more to discover on Home.',
  backToHome: 'Back to Home',
  ingredients: 'Ingredients',
  ingredientsHint: 'Tap an ingredient to tick it off as you cook.',
  steps: 'Steps',
  watchVideo: 'Watch video',
  photoCredit: (credit: string) => `Photo: ${credit}, via Wikimedia Commons`,
  summary: (ingredients: number, steps: number) =>
    `${ingredients} ingredient${ingredients === 1 ? '' : 's'} · ${steps} step${
      steps === 1 ? '' : 's'
    }`,
} as const;
