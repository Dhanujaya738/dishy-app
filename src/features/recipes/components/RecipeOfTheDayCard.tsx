import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { GradientFill } from '@/components/GradientFill';
import { Icon } from '@/components/Icon';
import { Skeleton } from '@/components/Skeleton';
import { SmartImage } from '@/components/SmartImage';
import { radius, shadows, spacing, useThemedStyles, type ColorTokens } from '@/theme';

import { RECIPES_TEXT } from '../constants';
import type { Recipe } from '../types';

type RecipeOfTheDayCardProps = {
  recipe: Recipe;
  onPress: (recipe: Recipe) => void;
};

const HERO_ASPECT_RATIO = 16 / 10;

/** Big photo card at the top of Home. Text sits on a dark band so it's readable on any photo. */
export function RecipeOfTheDayCard({ recipe, onPress }: RecipeOfTheDayCardProps) {
  const styles = useThemedStyles(createStyles);
  const details = [recipe.area, recipe.category].filter(Boolean).join(' · ');

  return (
    <Pressable
      onPress={() => onPress(recipe)}
      accessibilityRole="button"
      accessibilityLabel={`${RECIPES_TEXT.recipeOfTheDay}: ${recipe.name}`}
      accessibilityHint="Opens the recipe"
      testID="recipe-of-the-day"
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <SmartImage uri={recipe.imageUrl} style={styles.image} fallbackIconSize={40} />
      <View style={styles.badge}>
        <GradientFill />
        <Icon name="sun" size={14} color="onGradient" />
        <AppText variant="caption" color="onGradient">
          {RECIPES_TEXT.recipeOfTheDay}
        </AppText>
      </View>
      <View style={styles.band}>
        <View style={styles.bandText}>
          <AppText variant="heading" color="onScrim" numberOfLines={2}>
            {recipe.name}
          </AppText>
          {details ? (
            <AppText variant="caption" color="onScrim">
              {details}
            </AppText>
          ) : null}
        </View>
        <View style={styles.cta}>
          <GradientFill />
          <AppText variant="label" color="onGradient">
            {RECIPES_TEXT.tapToCook}
          </AppText>
          <Icon name="arrow-right" size={16} color="onGradient" />
        </View>
      </View>
    </Pressable>
  );
}

export function RecipeOfTheDaySkeleton() {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.skeleton}>
      <Skeleton height="100%" radius={radius.lg} />
    </View>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    card: {
      borderRadius: radius.lg,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: colors.gradientStart,
      backgroundColor: colors.surface,
      ...shadows.raised,
    },
    pressed: { opacity: 0.9, transform: [{ scale: 0.99 }] },
    image: { width: '100%', aspectRatio: HERO_ASPECT_RATIO },
    skeleton: { aspectRatio: HERO_ASPECT_RATIO },
    badge: {
      position: 'absolute',
      top: spacing.md,
      left: spacing.md,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: radius.pill,
      overflow: 'hidden',
      backgroundColor: colors.gradientStart,
    },
    band: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      padding: spacing.lg,
      backgroundColor: colors.scrimStrong,
    },
    bandText: { flex: 1, gap: spacing.xxs },
    cta: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: radius.pill,
      overflow: 'hidden',
      backgroundColor: colors.gradientStart,
    },
  });
