import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { RecipeSummary } from '@/features/recipes/types';

/**
 * Saved recipes, newest first. The whole summary is kept (not only the id)
 * so the Favourites tab shows names and photos even without a connection.
 */
export type FavouritesState = {
  items: RecipeSummary[];
  /** False until the saved list has been read from the phone on start-up. */
  loaded: boolean;
};

const initialState: FavouritesState = { items: [], loaded: false };

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    favouritesLoaded(state, action: PayloadAction<RecipeSummary[]>) {
      state.items = action.payload;
      state.loaded = true;
    },
    /** Saves the recipe, or removes it if it is already saved. */
    favouriteToggled(state, action: PayloadAction<RecipeSummary>) {
      const index = state.items.findIndex(item => item.id === action.payload.id);
      if (index === -1) {
        state.items.unshift(action.payload);
      } else {
        state.items.splice(index, 1);
      }
    },
    /** Undo for a removal: puts the recipe back where it was. */
    favouriteReinserted(state, action: PayloadAction<{ recipe: RecipeSummary; index: number }>) {
      const { recipe, index } = action.payload;
      if (state.items.some(item => item.id === recipe.id)) {
        return;
      }
      const position = Math.min(Math.max(index, 0), state.items.length);
      state.items.splice(position, 0, recipe);
    },
  },
});

export const { favouritesLoaded, favouriteToggled, favouriteReinserted } = favouritesSlice.actions;
export const favouritesReducer = favouritesSlice.reducer;
