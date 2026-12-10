import { useCallback } from 'react';
import { HapticFeedbackTypes, trigger } from 'react-native-haptic-feedback';
import { useStore } from 'react-redux';

import { useSnackbar } from '@/components/Snackbar';
import type { RecipeSummary } from '@/features/recipes/types';
import { useAppDispatch } from '@/redux/hooks';
import type { RootState } from '@/redux/store';

import { FAVOURITES_TEXT } from '../constants';
import { selectFavourites } from '../redux/favouritesSelectors';
import { favouriteReinserted, favouriteToggled } from '../redux/favouritesSlice';

/**
 * Save or un-save a recipe with feedback the user can see and feel:
 * a light tap + "Saved to Favourites", or "Removed" with an Undo button
 * instead of an "Are you sure?" dialog.
 */
export function useToggleFavourite() {
  const dispatch = useAppDispatch();
  // Read the list only when tapped, so screens don't re-render on every change.
  const store = useStore<RootState>();
  const { show } = useSnackbar();

  return useCallback(
    (recipe: RecipeSummary) => {
      const index = selectFavourites(store.getState()).findIndex(item => item.id === recipe.id);
      dispatch(favouriteToggled(recipe));

      if (index === -1) {
        trigger(HapticFeedbackTypes.impactLight);
        show({ message: FAVOURITES_TEXT.saved });
        return;
      }
      show({
        message: FAVOURITES_TEXT.removed,
        actionLabel: FAVOURITES_TEXT.undo,
        onAction: () => dispatch(favouriteReinserted({ recipe, index })),
      });
    },
    [dispatch, show, store],
  );
}
