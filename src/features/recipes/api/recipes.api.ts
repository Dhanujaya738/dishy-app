import { mealDbApi } from '@/api/mealDbApi';

import type {
  CategoriesResponse,
  Category,
  MealDto,
  MealsResponse,
  MealSummaryDto,
  Recipe,
  RecipeSummary,
} from '../types';
import { mapCategory, mapMeal, mapMealSummary, toSummary } from '../utils/mapMeal';

/**
 * TheMealDB endpoints. Every response is mapped to app types right here,
 * so components only ever see `Recipe`, `RecipeSummary` and `Category`.
 */
export const recipesApi = mealDbApi.injectEndpoints({
  endpoints: builder => ({
    getCategories: builder.query<Category[], void>({
      query: () => 'categories.php',
      transformResponse: (response: CategoriesResponse) =>
        (response.categories ?? []).map(mapCategory),
    }),

    getRecipesByCategory: builder.query<RecipeSummary[], string>({
      query: category => ({ url: 'filter.php', params: { c: category } }),
      transformResponse: (response: MealsResponse<MealSummaryDto>, _meta, category) =>
        (response.meals ?? []).map(meal => mapMealSummary(meal, category)),
    }),

    searchRecipes: builder.query<RecipeSummary[], string>({
      query: name => ({ url: 'search.php', params: { s: name } }),
      transformResponse: (response: MealsResponse<MealDto>) =>
        (response.meals ?? []).map(meal => toSummary(mapMeal(meal))),
    }),

    /** `null` means TheMealDB has no recipe with that id (e.g. an old shared link). */
    getRecipe: builder.query<Recipe | null, string>({
      query: id => ({ url: 'lookup.php', params: { i: id } }),
      transformResponse: (response: MealsResponse<MealDto>) => {
        const meal = response.meals?.[0];
        return meal ? mapMeal(meal) : null;
      },
    }),

    getRandomRecipe: builder.query<Recipe | null, void>({
      query: () => 'random.php',
      transformResponse: (response: MealsResponse<MealDto>) => {
        const meal = response.meals?.[0];
        return meal ? mapMeal(meal) : null;
      },
    }),
  }),
});

export const {
  useGetCategoriesQuery,
  useGetRecipesByCategoryQuery,
  useSearchRecipesQuery,
  useGetRecipeQuery,
  useGetRandomRecipeQuery,
} = recipesApi;
