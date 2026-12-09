import { useEffect, useState } from 'react';

import { useGetRandomRecipeQuery, useGetRecipeQuery } from '../api/recipes.api';
import { loadTodaysPick, saveTodaysPick } from '../utils/recipeOfTheDay';

/**
 * "Recipe of the day" really is one recipe per day: the first random pick is
 * saved with today's date and looked up again for the rest of the day, so it
 * doesn't change every time Home opens.
 */
export function useRecipeOfTheDay() {
  const [savedId] = useState(loadTodaysPick);

  const random = useGetRandomRecipeQuery(undefined, { skip: savedId !== null });
  const saved = useGetRecipeQuery(savedId ?? '', { skip: savedId === null });
  const query = savedId !== null ? saved : random;

  useEffect(() => {
    if (savedId === null && random.data) {
      saveTodaysPick(random.data.id);
    }
  }, [savedId, random.data]);

  return {
    recipe: query.data ?? null,
    isLoading: query.isLoading,
    refetch: query.refetch,
  };
}
