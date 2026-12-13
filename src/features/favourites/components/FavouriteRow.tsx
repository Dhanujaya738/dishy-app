import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { SmartImage } from '@/components/SmartImage';
import { Tag } from '@/components/Tag';
import type { RecipeSummary } from '@/features/recipes/types';
import { radius, shadows, spacing, useThemedStyles, type ColorTokens } from '@/theme';

import { RecipeFavouriteButton } from './RecipeFavouriteButton';
import { categoryFlavour } from '@/features/recipes/utils/categoryFlavour';
import { recipePhotoUrl } from '@/features/recipes/utils/recipePhoto';

type FavouriteRowProps = {
  recipe: RecipeSummary;
  onPress: (recipe: RecipeSummary) => void;
};

const THUMB_SIZE = 72;

/** One saved recipe: photo, name, category and a filled heart to remove it. */
export const FavouriteRow = memo(function FavouriteRowInner({
  recipe,
  onPress,
}: FavouriteRowProps) {
  const styles = useThemedStyles(createStyles);
  const label = recipe.category ? `${recipe.name}, ${recipe.category}` : recipe.name;

  return (
    <View style={styles.row}>
      <Pressable
        onPress={() => onPress(recipe)}
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityHint="Opens the recipe"
        testID={`favourite-row-${recipe.id}`}
        style={({ pressed }) => [styles.main, pressed && styles.pressed]}
      >
        <SmartImage uri={recipePhotoUrl(recipe.id, recipe.imageUrl)} style={styles.thumb} />
        <View style={styles.text}>
          <AppText variant="bodyStrong" numberOfLines={2}>
            {recipe.name}
          </AppText>
          {recipe.category ? (
            <Tag label={recipe.category} flavour={categoryFlavour(recipe.category)} />
          ) : null}
        </View>
      </Pressable>
      <RecipeFavouriteButton recipe={recipe} />
    </View>
  );
});

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      paddingRight: spacing.md,
      borderRadius: radius.lg,
      backgroundColor: colors.surface,
      ...shadows.card,
    },
    main: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      padding: spacing.sm,
    },
    pressed: { opacity: 0.85 },
    thumb: { width: THUMB_SIZE, height: THUMB_SIZE, borderRadius: radius.md },
    text: { flex: 1, gap: spacing.xs, alignItems: 'flex-start' },
  });
