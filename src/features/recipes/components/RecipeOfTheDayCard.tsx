import React from 'react';
import { Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';

import { AppText } from '@/components/AppText';
import { GradientFill, GradientStroke, PhotoFade } from '@/components/GradientFill';
import { Icon } from '@/components/Icon';
import { Skeleton } from '@/components/Skeleton';
import { SmartImage } from '@/components/SmartImage';
import {
  ColorModeScope,
  lightColors,
  radius,
  shadows,
  spacing,
  useThemedStyles,
  type ColorTokens,
} from '@/theme';

import { RECIPES_TEXT } from '../constants';
import type { Recipe } from '../types';
import { categoryFlavour } from '../utils/categoryFlavour';
import { recipePhotoUrl } from '../utils/recipePhoto';

type RecipeOfTheDayCardProps = {
  recipe: Recipe;
  onPress: (recipe: Recipe) => void;
};

/** Nearly square: big enough to feel like a magazine cover. */
const HERO_ASPECT_RATIO = 1.05;
/** On a wide screen (landscape, tablets) a near-square cover would fill the whole screen. */
const WIDE_ASPECT_RATIO = 2.2;

function useHeroAspectRatio() {
  const { width, height } = useWindowDimensions();
  return width > height ? WIDE_ASPECT_RATIO : HERO_ASPECT_RATIO;
}
/** Width of the gradient frame around the card. */
const FRAME = 2.5;

/**
 * The cover story of Home: a big photo with the name in large serif type on a
 * soft dark fade, so it's readable on any photo. The frame, badge and kicker
 * take the colour of the day's category (ember for beef, berry for desserts,
 * ocean for seafood...), so the cover changes colour with the dish. "Tap to
 * cook" is a white pill: the one action on the card stands out from any photo.
 */
export function RecipeOfTheDayCard({ recipe, onPress }: RecipeOfTheDayCardProps) {
  const styles = useThemedStyles(createStyles);
  const aspectRatio = useHeroAspectRatio();
  const details = [recipe.area, recipe.category].filter(Boolean).join(' · ');
  const counts = RECIPES_TEXT.summary(recipe.ingredients.length, recipe.steps.length);
  const flavour = categoryFlavour(recipe.category);

  return (
    <Pressable
      onPress={() => onPress(recipe)}
      accessibilityRole="button"
      accessibilityLabel={`${RECIPES_TEXT.recipeOfTheDay}: ${recipe.name}`}
      accessibilityHint="Opens the recipe"
      testID="recipe-of-the-day"
      style={({ pressed }) => [styles.frame, pressed && styles.pressed]}
    >
      <View style={styles.card}>
        <SmartImage
          uri={recipePhotoUrl(recipe.id, recipe.imageUrl)}
          style={[styles.image, { aspectRatio }]}
          fallbackIconSize={40}
        />
        <PhotoFade edge="bottom" height="72%" strength={0.92} />
        <View style={styles.badge}>
          <GradientFill flavour={flavour} />
          <Icon name="sun" size={15} color="onGradient" />
          <AppText variant="label" color="onGradient" style={styles.badgeText}>
            {RECIPES_TEXT.recipeOfTheDay.toUpperCase()}
          </AppText>
        </View>
        <View style={styles.caption}>
          {details ? (
            // The bright (dark-theme) shade of the flavour reads on the dark fade.
            <ColorModeScope mode="dark">
              <AppText variant="label" flavour={flavour} style={styles.kicker}>
                {details.toUpperCase()}
              </AppText>
            </ColorModeScope>
          ) : null}
          <AppText variant="display" color="onScrim" numberOfLines={2}>
            {recipe.name}
          </AppText>
          <View style={styles.footer}>
            <AppText variant="caption" color="onScrim" style={styles.counts}>
              {counts}
            </AppText>
            {/* White pill, so the deep (light-theme) shade of the flavour is used. */}
            <ColorModeScope mode="light">
              <View style={styles.cta}>
                <AppText variant="label" flavour={flavour}>
                  {RECIPES_TEXT.tapToCook}
                </AppText>
                <Icon name="arrow-right" size={16} flavour={flavour} />
              </View>
            </ColorModeScope>
          </View>
        </View>
      </View>
      <GradientStroke thickness={FRAME} cornerRadius={radius.xl} flavour={flavour} />
    </Pressable>
  );
}

export function RecipeOfTheDaySkeleton() {
  const aspectRatio = useHeroAspectRatio();
  return (
    <View style={{ aspectRatio }}>
      <Skeleton height="100%" radius={radius.xl} />
    </View>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    // The shadow lives on the outer view and the clipping on the inner one:
    // Android draws an elevation shadow badly on a view that also clips.
    frame: {
      borderRadius: radius.xl,
      backgroundColor: colors.surface,
      ...shadows.raised,
    },
    card: {
      borderRadius: radius.xl,
      overflow: 'hidden',
    },
    pressed: { opacity: 0.92, transform: [{ scale: 0.985 }] },
    image: { width: '100%' },
    // Solid pill in the category colour: bold enough to stand out on any photo.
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
      // White in both themes: the light theme's card colour.
      backgroundColor: lightColors.surface,
      ...shadows.raised,
    },
  });
