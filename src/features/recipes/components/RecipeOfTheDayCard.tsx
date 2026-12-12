import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { GradientFill, PhotoFade } from '@/components/GradientFill';
import { Icon } from '@/components/Icon';
import { Skeleton } from '@/components/Skeleton';
import { SmartImage } from '@/components/SmartImage';
import { radius, shadows, spacing, useThemedStyles, type ColorTokens } from '@/theme';

import { RECIPES_TEXT } from '../constants';
import type { Recipe } from '../types';
import { recipePhotoUrl } from '../utils/recipePhoto';

type RecipeOfTheDayCardProps = {
  recipe: Recipe;
  onPress: (recipe: Recipe) => void;
};

/** Nearly square: big enough to feel like a magazine cover. */
const HERO_ASPECT_RATIO = 1.05;
/** Width of the gradient frame around the card. */
const FRAME = 2;

/**
 * The cover story of Home: a big photo framed in the sunset gradient, with
 * the name in large serif type on a soft dark fade, so it's readable on any
 * photo.
 */
export function RecipeOfTheDayCard({ recipe, onPress }: RecipeOfTheDayCardProps) {
  const styles = useThemedStyles(createStyles);
  const details = [recipe.area, recipe.category].filter(Boolean).join(' · ');
  const counts = RECIPES_TEXT.summary(recipe.ingredients.length, recipe.steps.length);

  return (
    <Pressable
      onPress={() => onPress(recipe)}
      accessibilityRole="button"
      accessibilityLabel={`${RECIPES_TEXT.recipeOfTheDay}: ${recipe.name}`}
      accessibilityHint="Opens the recipe"
      testID="recipe-of-the-day"
      style={({ pressed }) => [styles.frame, pressed && styles.pressed]}
    >
      <GradientFill />
      <View style={styles.card}>
        <SmartImage
          uri={recipePhotoUrl(recipe.id, recipe.imageUrl)}
          style={styles.image}
          fallbackIconSize={40}
        />
        <PhotoFade edge="bottom" height="72%" strength={0.92} />
        <View style={styles.badge}>
          <GradientFill />
          <Icon name="sun" size={15} color="onGradient" />
          <AppText variant="label" color="onGradient" style={styles.badgeText}>
            {RECIPES_TEXT.recipeOfTheDay.toUpperCase()}
          </AppText>
        </View>
        <View style={styles.caption}>
          {details ? (
            <AppText variant="label" color="onScrim" style={styles.kicker}>
              {details.toUpperCase()}
            </AppText>
          ) : null}
          <AppText variant="display" color="onScrim" numberOfLines={2}>
            {recipe.name}
          </AppText>
          <View style={styles.footer}>
            <AppText variant="caption" color="onScrim" style={styles.counts}>
              {counts}
            </AppText>
            <View style={styles.cta}>
              <GradientFill />
              <AppText variant="label" color="onGradient">
                {RECIPES_TEXT.tapToCook}
              </AppText>
              <Icon name="arrow-right" size={16} color="onGradient" />
            </View>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

export function RecipeOfTheDaySkeleton() {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.skeleton}>
      <Skeleton height="100%" radius={radius.xl} />
    </View>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    frame: {
      padding: FRAME,
      borderRadius: radius.xl,
      overflow: 'hidden',
      backgroundColor: colors.gradientMiddle,
      ...shadows.raised,
    },
    card: {
      borderRadius: radius.xl - FRAME,
      overflow: 'hidden',
      backgroundColor: colors.surface,
    },
    pressed: { opacity: 0.92, transform: [{ scale: 0.985 }] },
    image: { width: '100%', aspectRatio: HERO_ASPECT_RATIO },
    skeleton: { aspectRatio: HERO_ASPECT_RATIO },
    // Solid sunset-gradient pill: bold enough to stand out on any photo.
    badge: {
      position: 'absolute',
      top: spacing.lg,
      left: spacing.lg,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs + 2,
      borderRadius: radius.pill,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: colors.glassBorder,
      ...shadows.raised,
    },
    badgeText: { letterSpacing: 1.2, fontSize: 12 },
    caption: {
      position: 'absolute',
      left: spacing.xl,
      right: spacing.xl,
      bottom: spacing.xl,
      gap: spacing.xs,
    },
    // Small spaced-out capitals above the name, like a magazine kicker.
    kicker: { letterSpacing: 1.5, fontSize: 12 },
    footer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      marginTop: spacing.sm,
    },
    counts: { flex: 1, opacity: 0.9 },
    cta: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.sm + 2,
      borderRadius: radius.pill,
      overflow: 'hidden',
      backgroundColor: colors.gradientMiddle,
    },
  });
