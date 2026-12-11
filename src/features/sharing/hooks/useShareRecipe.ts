import { useCallback } from 'react';
import { AppState, Platform, Share } from 'react-native';

import { useSnackbar } from '@/components/Snackbar';

import { SHARING_TEXT } from '../constants';
import { buildShareMessage } from '../utils/recipeLink';

type ShareableRecipe = { id: string; name: string };

/** If the share menu never takes over the screen, don't keep the user waiting. */
const LEAVE_TIMEOUT_MS = 1000;

/**
 * Android's Share.share() resolves the moment its menu opens, so a snackbar
 * shown then would play out hidden behind the menu. This waits until the
 * user has left for the menu and come back to Dishy.
 */
export function waitUntilBackInApp(): Promise<void> {
  return new Promise(resolve => {
    let left = false;
    const finish = () => {
      subscription.remove();
      clearTimeout(timer);
      resolve();
    };
    const subscription = AppState.addEventListener('change', state => {
      if (state !== 'active') {
        left = true;
      } else if (left) {
        finish();
      }
    });
    const timer = setTimeout(() => {
      if (!left) {
        finish();
      }
    }, LEAVE_TIMEOUT_MS);
  });
}

/**
 * Opens the phone's own share sheet (WhatsApp, Messages, email…) with the
 * recipe name and its dishy:// link. Gives feedback either way, so a tap
 * never feels ignored.
 */
export function useShareRecipe() {
  const snackbar = useSnackbar();

  return useCallback(
    async ({ id, name }: ShareableRecipe) => {
      try {
        const result = await Share.share(
          { message: buildShareMessage(name, id), title: SHARING_TEXT.shareRecipe(name) },
          { dialogTitle: SHARING_TEXT.sheetTitle },
        );
        if (result.action === Share.sharedAction) {
          if (Platform.OS === 'android') {
            await waitUntilBackInApp();
          }
          snackbar.show({ message: SHARING_TEXT.linkReady });
        }
      } catch {
        snackbar.show({ message: SHARING_TEXT.shareFailed });
      }
    },
    [snackbar],
  );
}
