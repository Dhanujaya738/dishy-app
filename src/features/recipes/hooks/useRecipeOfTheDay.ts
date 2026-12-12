import { useState } from 'react';

import { useGetRecipeQuery } from '../api/recipes.api';
import { featuredRecipeId } from '../utils/recipeOfTheDay';

/**
 * "Recipe of the day": one hand-picked cover recipe per day (see
 * FEATURED_RECIPE_IDS). The id is fixed when Home opens, so it doesn't
 * change under the user at midnight.
 */
export function useRecipeOfTheDay() {
  const [recipeId] = useState(() => featuredRecipeId());
  const query = useGetRecipeQuery(recipeId);

  return {
    recipe: query.data ?? null,
    isLoading: query.isLoading,
    refetch: query.refetch,
  };
}
