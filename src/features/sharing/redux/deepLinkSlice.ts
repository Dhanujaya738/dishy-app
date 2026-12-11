import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { RootState } from '@/redux/store';

export type DeepLinkState = {
  /** A recipe link that arrived while signed out. Opened right after sign in. */
  pendingRecipeId: string | null;
};

const initialState: DeepLinkState = { pendingRecipeId: null };

const deepLinkSlice = createSlice({
  name: 'deepLink',
  initialState,
  reducers: {
    /** A newer link replaces an older one: the user wants the last thing they tapped. */
    pendingRecipeSaved(state, action: PayloadAction<string>) {
      state.pendingRecipeId = action.payload;
    },
    pendingRecipeCleared(state) {
      state.pendingRecipeId = null;
    },
  },
});

export const { pendingRecipeSaved, pendingRecipeCleared } = deepLinkSlice.actions;
export const deepLinkReducer = deepLinkSlice.reducer;

export const selectPendingRecipeId = (state: RootState) => state.deepLink.pendingRecipeId;
