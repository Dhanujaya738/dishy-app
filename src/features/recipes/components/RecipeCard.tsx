import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Skeleton } from '@/components/Skeleton';
import { SmartImage } from '@/components/SmartImage';
import { Tag } from '@/components/Tag';
import { RecipeFavouriteButton } from '@/features/favourites/components/RecipeFavouriteButton';
import { radius, shadows, spacing, useThemedStyles, type ColorTokens } from '@/theme';

import type { RecipeSummary } from '../types';
import { mealImageUrl } from '../utils/mapMeal';

type RecipeCardProps = {
  recipe: RecipeSummary;
  width: number;
  onPress: (recipe: RecipeSummary) => void;
};

/**
 * Grid card: square photo, name (2 lines max), category and a heart.
 * The heart sits next to the card button, not inside it, so screen readers
 * can reach both.
 */
export const RecipeCard = memo(function RecipeCardInner({
  recipe,
  width,
  onPress,
}: RecipeCardProps) {
  const styles = useThemedStyles(createStyles);
  const label = recipe.category ? `${recipe.name}, ${recipe.category}` : recipe.name;

  return (
    <View style={{ width }}>
      <Pressable
        onPress={() => onPress(recipe)}
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityHint="Opens the recipe"
        testID={`recipe-card-${recipe.id}`}
        style={({ pressed }) => [styles.card, styles.fill, pressed && styles.pressed]}
      >
        <SmartImage uri={mealImageUrl(recipe.imageUrl, 'large')} style={styles.image} />
        <View style={styles.body}>
          <AppText variant="bodyStrong" numberOfLines={2}>
            {recipe.name}
          </AppText>
          {recipe.category ? <Tag label={recipe.category} /> : null}
        </View>
      </Pressable>
      <View style={styles.favourite}>
        <RecipeFavouriteButton recipe={recipe} />
      </View>
    </View>
  );
});

/** Same size and shape as RecipeCard, shown while the list loads. */
export function RecipeCardSkeleton({ width }: { width: number }) {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={[styles.card, { width }]}>
      <Skeleton height={width} radius={0} />
      <View style={styles.body}>
        <Skeleton width="90%" height={14} />
        <Skeleton width="60%" height={14} />
        <Skeleton width={64} height={20} radius={radius.pill} />
      </View>
    </View>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    card: {
      borderRadius: radius.lg,
      backgroundColor: colors.surface,
      overflow: 'hidden',
      ...shadows.card,
    },
    fill: { flexGrow: 1 },
    favourite: { position: 'absolute', top: spacing.sm, right: spacing.sm },
    pressed: { opacity: 0.85, transform: [{ scale: 0.98 }] },
    image: { width: '100%', aspectRatio: 1 },
    body: { padding: spacing.md, gap: spacing.sm, flexGrow: 1 },
  });
