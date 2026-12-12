import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { GradientFill, PhotoFade } from '@/components/GradientFill';
import { Skeleton } from '@/components/Skeleton';
import { SmartImage } from '@/components/SmartImage';
import { RecipeFavouriteButton } from '@/features/favourites/components/RecipeFavouriteButton';
import { radius, shadows, spacing, useThemedStyles, type ColorTokens } from '@/theme';

import type { RecipeSummary } from '../types';
import { categoryFlavour } from '../utils/categoryFlavour';
import { recipePhotoUrl } from '../utils/recipePhoto';

/** Portrait cards (4:5) show more of the food than squares, like a magazine. */
const CARD_ASPECT_RATIO = 4 / 5;

type RecipeCardProps = {
  recipe: RecipeSummary;
  width: number;
  onPress: (recipe: RecipeSummary) => void;
};

/**
 * Grid card in an editorial style: the photo fills the whole card and the
 * name sits on a soft dark fade at the bottom, with a small category
 * pill in the category's colour. The heart sits next to the card button, not inside it, so screen
 * readers can reach both.
 */
export const RecipeCard = memo(function RecipeCardInner({
  recipe,
  width,
  onPress,
}: RecipeCardProps) {
  const styles = useThemedStyles(createStyles);
  const label = recipe.category ? `${recipe.name}, ${recipe.category}` : recipe.name;

  return (
    <View style={[styles.card, { width }]}>
      <Pressable
        onPress={() => onPress(recipe)}
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityHint="Opens the recipe"
        testID={`recipe-card-${recipe.id}`}
        style={({ pressed }) => [styles.fill, pressed && styles.pressed]}
      >
        <SmartImage uri={recipePhotoUrl(recipe.id, recipe.imageUrl)} style={styles.image} />
        <PhotoFade edge="bottom" height="65%" strength={0.88} />
        <View style={styles.caption}>
          {recipe.category ? (
            <View style={styles.pill}>
              <GradientFill flavour={categoryFlavour(recipe.category)} />
              <AppText variant="caption" color="onGradient" numberOfLines={1}>
                {recipe.category}
              </AppText>
            </View>
          ) : null}
          <AppText variant="bodyStrong" color="onScrim" numberOfLines={2}>
            {recipe.name}
          </AppText>
        </View>
      </Pressable>
      <View style={styles.favourite}>
        <RecipeFavouriteButton recipe={recipe} variant="overlay" />
      </View>
    </View>
  );
});

/** Same size and shape as RecipeCard, shown while the list loads. */
export function RecipeCardSkeleton({ width }: { width: number }) {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={[styles.card, { width }]}>
      <Skeleton height={width / CARD_ASPECT_RATIO} radius={radius.lg} />
    </View>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    card: {
      borderRadius: radius.lg,
      backgroundColor: colors.surface,
      ...shadows.card,
    },
    fill: { borderRadius: radius.lg, overflow: 'hidden' },
    pressed: { opacity: 0.9, transform: [{ scale: 0.98 }] },
    image: { width: '100%', aspectRatio: CARD_ASPECT_RATIO },
    caption: {
      position: 'absolute',
      left: spacing.md,
      right: spacing.md,
      bottom: spacing.md,
      gap: spacing.xs,
    },
    // Solid pill in the category's food colour, so categories read at a glance.
    pill: {
      alignSelf: 'flex-start',
      paddingHorizontal: spacing.sm,
      paddingVertical: 2,
      borderRadius: radius.pill,
      overflow: 'hidden',
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.glassBorder,
    },
    favourite: { position: 'absolute', top: spacing.sm, right: spacing.sm },
  });
