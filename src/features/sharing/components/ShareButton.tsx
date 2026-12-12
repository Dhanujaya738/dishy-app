import React, { useState } from 'react';

import { Button } from '@/components/Button';

import { SHARING_TEXT } from '../constants';
import { useShareRecipe } from '../hooks/useShareRecipe';
import { ShareSheet } from './ShareSheet';

type ShareButtonProps = {
  recipe: { id: string; name: string };
};

/** "Share" in the recipe's action bar. Opens a sheet: share the link, or show it as a QR code. */
export function ShareButton({ recipe }: ShareButtonProps) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const shareRecipe = useShareRecipe();

  const shareLink = () => {
    // Close our sheet first so the phone's share sheet isn't stacked on top of it.
    setSheetOpen(false);
    shareRecipe(recipe);
  };

  return (
    <>
      <Button
        title={SHARING_TEXT.share}
        icon="share-2"
        // Ocean, not the sunset of "Save" next to it: two different actions, two colours.
        flavour="ocean"
        onPress={() => setSheetOpen(true)}
        accessibilityLabel={SHARING_TEXT.shareRecipe(recipe.name)}
        fullWidth
        testID="share-button"
      />
      <ShareSheet
        visible={sheetOpen}
        onClose={() => setSheetOpen(false)}
        recipe={recipe}
        onShareLink={shareLink}
      />
    </>
  );
}
