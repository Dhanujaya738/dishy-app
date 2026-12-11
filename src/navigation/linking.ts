import { Linking } from 'react-native';
import type { LinkingOptions } from '@react-navigation/native';

import { selectIsAuthenticated } from '@/features/auth/redux/authSelectors';
import { pendingRecipeSaved } from '@/features/sharing/redux/deepLinkSlice';
import { LINK_PREFIX, parseRecipeLink } from '@/features/sharing/utils/recipeLink';
import type { AppStore } from '@/redux/store';

import type { RootStackParamList } from './types';

/**
 * Decides what happens to a link that opened the app.
 * - Not a Dishy recipe link: ignored.
 * - Signed in: handed to React Navigation, which opens the recipe.
 * - Signed out: remembered, and opened right after the user signs in
 *   (the Recipe screen doesn't exist yet while the sign-in screens are shown).
 */
export function routeIncomingLink(url: string | null | undefined, store: AppStore): string | null {
  const recipeId = parseRecipeLink(url);
  if (!url || !recipeId) {
    return null;
  }
  if (selectIsAuthenticated(store.getState())) {
    return url;
  }
  store.dispatch(pendingRecipeSaved(recipeId));
  return null;
}

/**
 * `dishy://recipe/52772` → Main › HomeTab › RecipeDetail { recipeId: '52772' }.
 * Home is put underneath, so Back from a shared recipe lands on Home instead
 * of closing the app. Works on cold start, from the background and in the foreground.
 */
export function createLinking(store: AppStore): LinkingOptions<RootStackParamList> {
  return {
    prefixes: [LINK_PREFIX],
    config: {
      screens: {
        Main: {
          screens: {
            HomeTab: {
              initialRouteName: 'Home',
              screens: { RecipeDetail: 'recipe/:recipeId' },
            },
          },
        },
      },
    },
    async getInitialURL() {
      return routeIncomingLink(await Linking.getInitialURL(), store);
    },
    subscribe(listener) {
      const subscription = Linking.addEventListener('url', ({ url }) => {
        const handled = routeIncomingLink(url, store);
        if (handled) {
          listener(handled);
        }
      });
      return () => subscription.remove();
    },
  };
}
