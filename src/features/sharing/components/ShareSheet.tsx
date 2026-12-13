import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { BottomSheet } from '@/components/BottomSheet';
import { Button } from '@/components/Button';
import { Icon, type IconName } from '@/components/Icon';
import { layout, radius, spacing, useFlavour, useThemedStyles, type ColorTokens } from '@/theme';

import { SHARING_TEXT } from '../constants';
import { buildRecipeLink } from '../utils/recipeLink';
import { ShareQrCode } from './ShareQrCode';

type ShareSheetProps = {
  visible: boolean;
  onClose: () => void;
  recipe: { id: string; name: string };
  onShareLink: () => void;
};

/** Two clear choices, then (for QR) the code itself in the same sheet. */
export function ShareSheet({ visible, onClose, recipe, onShareLink }: ShareSheetProps) {
  const [showQr, setShowQr] = useState(false);

  // Always start on the two choices when the sheet opens again.
  useEffect(() => {
    if (visible) {
      setShowQr(false);
    }
  }, [visible]);

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title={showQr ? SHARING_TEXT.qrTitle : SHARING_TEXT.sheetTitle}
      testID="share-sheet"
    >
      {showQr ? (
        <>
          <ShareQrCode link={buildRecipeLink(recipe.id)} recipeName={recipe.name} />
          <Button
            title={SHARING_TEXT.done}
            flavour="ocean"
            onPress={onClose}
            fullWidth
            testID="share-qr-done"
          />
        </>
      ) : (
        <View style={stylesStatic.options}>
          <ShareOption
            icon="link"
            label={SHARING_TEXT.shareLink}
            hint={SHARING_TEXT.shareLinkHint}
            onPress={onShareLink}
            testID="share-link"
          />
          <ShareOption
            icon="grid"
            label={SHARING_TEXT.showQr}
            hint={SHARING_TEXT.showQrHint}
            onPress={() => setShowQr(true)}
            testID="share-show-qr"
          />
        </View>
      )}
    </BottomSheet>
  );
}

type ShareOptionProps = {
  icon: IconName;
  label: string;
  hint: string;
  onPress: () => void;
  testID: string;
};

function ShareOption({ icon, label, hint, onPress, testID }: ShareOptionProps) {
  const styles = useThemedStyles(createStyles);
  // Ocean, like the Share button: everything about sharing has one colour.
  const ocean = useFlavour('ocean');
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={hint}
      testID={testID}
      style={({ pressed }) => [styles.option, pressed && styles.pressed]}
    >
      <View style={[styles.iconCircle, { backgroundColor: ocean.soft }]}>
        <Icon name={icon} size={20} flavour="ocean" />
      </View>
      <View style={styles.text}>
        <AppText variant="bodyStrong">{label}</AppText>
        <AppText variant="caption" color="textMuted">
          {hint}
        </AppText>
      </View>
      <Icon name="chevron-right" size={20} color="textMuted" />
    </Pressable>
  );
}

const stylesStatic = StyleSheet.create({
  options: { gap: spacing.xs },
});

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    option: {
      minHeight: layout.minTouchTarget + spacing.lg,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      paddingHorizontal: spacing.sm,
      borderRadius: radius.lg,
    },
    pressed: { backgroundColor: colors.surfaceMuted },
    iconCircle: {
      width: 40,
      height: 40,
      borderRadius: radius.pill,
      alignItems: 'center',
      justifyContent: 'center',
    },
    text: { flex: 1, gap: spacing.xxs },
  });
