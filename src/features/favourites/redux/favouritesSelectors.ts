import { createSelector } from '@reduxjs/toolkit';

import type { RootState } from '@/redux/store';

export const selectFavourites = (state: RootState) => state.favourites.items;

export const selectFavouriteCount = (state: RootState) => state.favourites.items.length;

/** A Set of saved ids, rebuilt only when the list changes, so each heart checks in O(1). */
export const selectFavouriteIds = createSelector(
  [selectFavourites],
  items => new Set(items.map(item => item.id)),
);

export const selectIsFavourite = (state: RootState, recipeId: string) =>
  selectFavouriteIds(state).has(recipeId);
