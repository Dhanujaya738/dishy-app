import { useCallback } from 'react';
import { Share } from 'react-native';

import { useSnackbar } from '@/components/Snackbar';

import { SHARING_TEXT } from '../constants';
import { buildShareMessage } from '../utils/recipeLink';

type ShareableRecipe = { id: string; name: string };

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
          snackbar.show({ message: SHARING_TEXT.linkReady });
        }
      } catch {
        snackbar.show({ message: SHARING_TEXT.shareFailed });
      }
    },
    [snackbar],
  );
}
