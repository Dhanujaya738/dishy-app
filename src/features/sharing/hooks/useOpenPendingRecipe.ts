import { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';

import { useAppDispatch, useAppSelector } from '@/redux/hooks';

import { pendingRecipeCleared, selectPendingRecipeId } from '../redux/deepLinkSlice';

/**
 * Runs once the signed-in tabs appear. If a shared link arrived while the
 * user was signed out, it opens that recipe now, with Home underneath.
 */
export function useOpenPendingRecipe() {
  const navigation = useNavigation();
  const dispatch = useAppDispatch();
  const pendingRecipeId = useAppSelector(selectPendingRecipeId);

  useEffect(() => {
    if (!pendingRecipeId) {
      return;
    }
    dispatch(pendingRecipeCleared());
    navigation.navigate('Main', {
      screen: 'HomeTab',
      params: { screen: 'RecipeDetail', params: { recipeId: pendingRecipeId }, initial: false },
    });
  }, [dispatch, navigation, pendingRecipeId]);
}
