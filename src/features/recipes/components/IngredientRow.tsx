import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Icon } from '@/components/Icon';
import { SmartImage } from '@/components/SmartImage';
import { layout, radius, spacing, useThemedStyles, type ColorTokens } from '@/theme';

import type { Ingredient } from '../types';

type IngredientRowProps = {
  ingredient: Ingredient;
  checked: boolean;
  onToggle: () => void;
};

/** One ingredient as a checklist row: tap to tick it off while cooking. */
export const IngredientRow = memo(function IngredientRowInner({
  ingredient,
  checked,
  onToggle,
}: IngredientRowProps) {
  const styles = useThemedStyles(createStyles);
  const label = ingredient.measure ? `${ingredient.measure} ${ingredient.name}` : ingredient.name;

  return (
    <Pressable
      onPress={onToggle}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      accessibilityLabel={label}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      {/* A ticked row fades back, so what's left to do stands out. */}
      <View style={checked && styles.faded}>
        <SmartImage uri={ingredient.imageUrl} style={styles.thumb} fallbackIconSize={18} />
      </View>
      <View style={[styles.text, checked && styles.faded]}>
        <AppText
          variant="bodyStrong"
          color={checked ? 'textMuted' : 'text'}
          style={checked && styles.done}
        >
          {ingredient.name}
        </AppText>
        {ingredient.measure ? (
          <AppText variant="caption" color="textMuted">
            {ingredient.measure}
          </AppText>
        ) : null}
      </View>
      <Icon
        name={checked ? 'check-circle' : 'circle'}
        size={24}
        color={checked ? 'success' : 'textMuted'}
      />
    </Pressable>
  );
});

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    row: {
      minHeight: layout.minTouchTarget + spacing.md,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.md,
      borderRadius: radius.md,
    },
    pressed: { backgroundColor: colors.surfaceMuted },
    thumb: {
      width: 44,
      height: 44,
      borderRadius: radius.md,
      backgroundColor: colors.surfaceMuted,
    },
    text: { flex: 1, gap: spacing.xxs },
    done: { textDecorationLine: 'line-through' },
    faded: { opacity: 0.5 },
  });
