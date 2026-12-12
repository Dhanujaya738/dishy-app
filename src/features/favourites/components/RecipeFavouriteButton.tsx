import React from 'react';

import type { RecipeSummary } from '@/features/recipes/types';
import { useAppSelector } from '@/redux/hooks';

import { useToggleFavourite } from '../hooks/useToggleFavourite';
import { selectIsFavourite } from '../redux/favouritesSelectors';
import { FavouriteButton } from './FavouriteButton';

type RecipeFavouriteButtonProps = {
  recipe: RecipeSummary;
  variant?: 'card' | 'overlay' | 'bar';
};

/**
 * FavouriteButton wired to the store. Each button watches only its own
 * recipe, so saving one card doesn't re-render the whole grid.
 */
export function RecipeFavouriteButton({ recipe, variant = 'card' }: RecipeFavouriteButtonProps) {
  const saved = useAppSelector(state => selectIsFavourite(state, recipe.id));
  const toggleFavourite = useToggleFavourite();

  return (
    <FavouriteButton
      saved={saved}
      variant={variant}
      recipeName={recipe.name}
      onPress={() => toggleFavourite(recipe)}
      testID={`favourite-${recipe.id}`}
    />
  );
}
