/**
 * Two kinds of types on purpose:
 * - `...Dto` is exactly what TheMealDB sends (odd names, nulls, 20 numbered fields).
 * - `Recipe` is what the app uses: clean names, arrays, no nulls.
 * mapMeal.ts is the only place that knows about both, so the API's quirks
 * never leak into the screens.
 */

/** Full meal from search.php, lookup.php and random.php. */
export type MealDto = {
  idMeal: string;
  strMeal: string;
  strCategory: string | null;
  strArea: string | null;
  strInstructions: string | null;
  strMealThumb: string | null;
  strTags: string | null;
  strYoutube: string | null;
  strSource: string | null;
  // strIngredient1..20 and strMeasure1..20
  [key: `strIngredient${number}`]: string | null | undefined;
  [key: `strMeasure${number}`]: string | null | undefined;
};

/** Short meal from filter.php (no category, instructions or ingredients). */
export type MealSummaryDto = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string | null;
};

export type CategoryDto = {
  idCategory: string;
  strCategory: string;
  strCategoryThumb: string;
  strCategoryDescription: string;
};

/** TheMealDB answers "nothing found" with `{ meals: null }`, not an empty array. */
export type MealsResponse<T> = { meals: T[] | null };
export type CategoriesResponse = { categories: CategoryDto[] | null };

export type Ingredient = {
  name: string;
  /** "1 cup", "to taste", or empty when the recipe gives none. */
  measure: string;
  imageUrl: string;
};

export type Recipe = {
  id: string;
  name: string;
  category: string | null;
  area: string | null;
  imageUrl: string | null;
  tags: string[];
  ingredients: Ingredient[];
  steps: string[];
  youtubeUrl: string | null;
  sourceUrl: string | null;
};

/** Enough to draw a card in a list. */
export type RecipeSummary = {
  id: string;
  name: string;
  imageUrl: string | null;
  category: string | null;
};

export type Category = {
  id: string;
  name: string;
  /** Cut-out photo of the category's food (transparent PNG), null if unsafe or missing. */
  imageUrl: string | null;
};
