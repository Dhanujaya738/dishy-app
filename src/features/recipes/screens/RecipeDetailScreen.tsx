import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, Linking, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { FocusAwareStatusBar } from '@/components/FocusAwareStatusBar';
import { GradientFill, PhotoFade } from '@/components/GradientFill';
import { Icon, type IconName } from '@/components/Icon';
import { Button } from '@/components/Button';
import { EmptyState } from '@/components/EmptyState';
import { ErrorState } from '@/components/ErrorState';
import { IconButton } from '@/components/IconButton';
import { Screen } from '@/components/Screen';
import { Skeleton } from '@/components/Skeleton';
import { SmartImage } from '@/components/SmartImage';
import { useSnackbarLift } from '@/components/Snackbar';
import { Tag } from '@/components/Tag';
import { RecipeFavouriteButton } from '@/features/favourites/components/RecipeFavouriteButton';
import { ShareButton } from '@/features/sharing/components/ShareButton';
import type { RecipeDetailScreenProps } from '@/navigation/types';
import {
  layout,
  radius,
  shadows,
  spacing,
  useTheme,
  useThemedStyles,
  type ColorTokens,
  type Flavour,
} from '@/theme';

import { useGetRecipeQuery } from '../api/recipes.api';
import { IngredientRow } from '../components/IngredientRow';
import { StepItem } from '../components/StepItem';
import { RECIPES_TEXT } from '../constants';
import type { Recipe } from '../types';
import { toSummary } from '../utils/mapMeal';
import { categoryFlavour } from '../utils/categoryFlavour';
import { recipePhotoCredit, recipePhotoUrl } from '../utils/recipePhoto';

/** How far the dark fade reaches below the status bar, past the back button. */
const TOP_SCRIM_EXTRA = 96;
/** The bar that fades in at the top once the photo has scrolled away. */
const HEADER_HEIGHT = 64;

/** Photo height: a bit taller on tablets, never more than 45% of the screen. */
function useHeroHeight() {
  const { width, height } = useWindowDimensions();
  return Math.round(Math.min(width * 0.85, height * 0.45));
}

/**
 * Only the recipe id comes in through navigation; the screen loads the rest
 * itself. That keeps deep links simple: `dishy://recipe/52772` is enough.
 */
export function RecipeDetailScreen({ navigation, route }: RecipeDetailScreenProps) {
  const { recipeId } = route.params;
  const { currentData: recipe, error, isError, isFetching, refetch } = useGetRecipeQuery(recipeId);

  const goHome = useCallback(
    () => navigation.navigate('HomeTab', { screen: 'Home' }),
    [navigation],
  );

  const goBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      goHome();
    }
  }, [navigation, goHome]);

  if (isError) {
    return (
      <Screen>
        <BackButton onPress={goBack} floating={false} />
        <View style={styles.centre}>
          <ErrorState error={error} onRetry={refetch} testID="recipe-error" />
        </View>
      </Screen>
    );
  }

  if (recipe === undefined || (isFetching && recipe === null)) {
    return <RecipeDetailSkeleton onBack={goBack} />;
  }

  if (recipe === null) {
    return (
      <Screen>
        <BackButton onPress={goBack} floating={false} />
        <View style={styles.centre}>
          <EmptyState
            icon="book"
            title={RECIPES_TEXT.notFoundTitle}
            message={RECIPES_TEXT.notFoundMessage}
            actionLabel={RECIPES_TEXT.backToHome}
            actionIcon="home"
            onAction={goHome}
            testID="recipe-not-found"
          />
        </View>
      </Screen>
    );
  }

  return <RecipeContent recipe={recipe} onBack={goBack} />;
}

function RecipeContent({ recipe, onBack }: { recipe: Recipe; onBack: () => void }) {
  const styles = useThemedStyles(createStyles);
  const insets = useSafeAreaInsets();
  const { isDark } = useTheme();
  const heroHeight = useHeroHeight();
  const scrollY = useRef(new Animated.Value(0)).current;
  // Once the photo has scrolled away, the status bar gets a solid background
  // and theme-coloured icons, so the clock never sits on top of text.
  const photoGoneAt = heroHeight - insets.top - radius.xl;
  const [photoGone, setPhotoGone] = useState(false);
  const [checked, setChecked] = useState<ReadonlySet<number>>(new Set());
  // Snackbars ("Saved to Favourites") appear above the action bar, not on top of it.
  const [actionBarHeight, setActionBarHeight] = useState(0);
  useSnackbarLift(actionBarHeight);

  const toggleIngredient = useCallback((index: number) => {
    setChecked(previous => {
      const next = new Set(previous);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  }, []);

  // Parallax: the photo scrolls at half speed and stretches when pulled down.
  const imageTranslate = scrollY.interpolate({
    inputRange: [-heroHeight, 0, heroHeight],
    outputRange: [-heroHeight / 2, 0, heroHeight / 2],
    extrapolateRight: 'clamp',
  });
  const imageScale = scrollY.interpolate({
    inputRange: [-heroHeight, 0],
    outputRange: [2, 1],
    extrapolate: 'clamp',
  });

  useEffect(() => {
    const id = scrollY.addListener(({ value }) =>
      setPhotoGone(value >= photoGoneAt - HEADER_HEIGHT - 20),
    );
    return () => scrollY.removeListener(id);
  }, [scrollY, photoGoneAt]);

  const statusBarBackground = scrollY.interpolate({
    inputRange: [photoGoneAt - HEADER_HEIGHT - 40, photoGoneAt - HEADER_HEIGHT],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  // One accent colour per recipe, taken from its category (ember for beef,
  // berry for desserts...): the kicker, stat icons, video button and step
  // numbers all share it, so the page stays calm. Save and Share keep the
  // brand colours; the ingredient tick stays green because it means "done".
  const accent = categoryFlavour(recipe.category);
  const photoCredit = recipePhotoCredit(recipe.id);
  const kicker = [recipe.category, recipe.area].filter(Boolean).join(' · ');
  // Category and cuisine are already in the kicker; only the extra tags remain.
  const extraTags = recipe.tags.filter(
    (tag, index, all) =>
      tag !== recipe.category && tag !== recipe.area && all.indexOf(tag) === index,
  );

  return (
    <View style={styles.root}>
      {/* White icons over the photo; theme icons once the photo is gone. */}
      <FocusAwareStatusBar barStyle={photoGone && !isDark ? 'dark-content' : 'light-content'} />
      <Animated.ScrollView
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], {
          useNativeDriver: true,
        })}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        testID="recipe-scroll"
      >
        <Animated.View
          style={{
            height: heroHeight,
            transform: [{ translateY: imageTranslate }, { scale: imageScale }],
          }}
        >
          <SmartImage
            uri={recipePhotoUrl(recipe.id, recipe.imageUrl)}
            style={styles.fill}
            fallbackIconSize={48}
          />
          <PhotoFade edge="top" height={insets.top + TOP_SCRIM_EXTRA} />
        </Animated.View>

        <View style={styles.sheet}>
          <View style={styles.titleBlock}>
            {kicker ? (
              <AppText variant="label" flavour={accent} style={styles.kicker}>
                {kicker.toUpperCase()}
              </AppText>
            ) : null}
            <AppText variant="display" accessibilityRole="header" testID="recipe-title">
              {recipe.name}
            </AppText>
            <View
              style={styles.stats}
              accessible
              accessibilityLabel={RECIPES_TEXT.summary(
                recipe.ingredients.length,
                recipe.steps.length,
              )}
              testID="recipe-summary"
            >
              <StatTile
                icon="shopping-bag"
                flavour={accent}
                value={recipe.ingredients.length}
                label="Ingredients"
              />
              <StatTile icon="list" flavour={accent} value={recipe.steps.length} label="Steps" />
              <StatTile icon="globe" flavour={accent} value={recipe.area ?? '—'} label="Cuisine" />
            </View>
            {extraTags.length > 0 ? (
              <View style={styles.tags}>
                {extraTags.map(tag => (
                  <Tag key={tag} label={tag} />
                ))}
              </View>
            ) : null}
          </View>

          {recipe.youtubeUrl ? (
            <Button
              title={RECIPES_TEXT.watchVideo}
              icon="youtube"
              variant="secondary"
              flavour={accent}
              onPress={() => {
                if (recipe.youtubeUrl) {
                  Linking.openURL(recipe.youtubeUrl).catch(() => undefined);
                }
              }}
              accessibilityHint="Opens the cooking video on YouTube"
              testID="recipe-video"
            />
          ) : null}

          {photoCredit ? (
            <AppText variant="caption" color="textMuted" testID="recipe-photo-credit">
              {RECIPES_TEXT.photoCredit(photoCredit)}
            </AppText>
          ) : null}

          {recipe.ingredients.length > 0 ? (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <AppText variant="title" accessibilityRole="header">
                  {RECIPES_TEXT.ingredients}
                </AppText>
                <AppText variant="caption" color="textMuted">
                  {RECIPES_TEXT.ingredientsHint}
                </AppText>
              </View>
              <View style={[styles.card, shadows.card]}>
                {recipe.ingredients.map((ingredient, index) => (
                  <IngredientRow
                    key={`${ingredient.name}-${index}`}
                    ingredient={ingredient}
                    checked={checked.has(index)}
                    onToggle={() => toggleIngredient(index)}
                  />
                ))}
              </View>
            </View>
          ) : null}

          {recipe.steps.length > 0 ? (
            <View style={styles.section}>
              <AppText variant="title" accessibilityRole="header">
                {RECIPES_TEXT.steps}
              </AppText>
              <View style={styles.steps}>
                {recipe.steps.map((step, index) => (
                  <StepItem key={index} number={index + 1} text={step} flavour={accent} />
                ))}
              </View>
            </View>
          ) : null}
        </View>
      </Animated.ScrollView>

      {/* Always in reach, however far down the recipe you are. */}
      <View
        style={[
          styles.actionDock,
          { paddingBottom: Math.max(insets.bottom, spacing.sm) + spacing.xs },
        ]}
        onLayout={event => setActionBarHeight(Math.round(event.nativeEvent.layout.height))}
      >
        <View style={styles.actionBar}>
          <View style={styles.action}>
            <RecipeFavouriteButton recipe={toSummary(recipe)} variant="bar" />
          </View>
          <View style={styles.action}>
            <ShareButton recipe={recipe} />
          </View>
        </View>
      </View>

      <Animated.View
        // Once the photo has scrolled away, a solid header fades in under the
        // back button and names the recipe, so the list never slides under a
        // bare status bar.
        pointerEvents="none"
        style={[
          styles.header,
          {
            height: insets.top + HEADER_HEIGHT,
            paddingTop: insets.top,
            opacity: statusBarBackground,
          },
        ]}
      >
        <AppText variant="subtitle" numberOfLines={1} style={styles.headerTitle}>
          {recipe.name}
        </AppText>
      </Animated.View>
      {/* Over the photo: a dark circle. On the solid header: a plain arrow. */}
      <BackButton onPress={onBack} topInset={insets.top} onPhoto={!photoGone} />
    </View>
  );
}

type StatTileProps = { icon: IconName; flavour: Flavour; value: number | string; label: string };

/** One fact about the recipe: an icon in the recipe's accent colour, a big value and a small label. */
function StatTile({ icon, flavour, value, label }: StatTileProps) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={[styles.stat, shadows.card]}>
      <View style={styles.statIcon}>
        <GradientFill flavour={flavour} />
        <Icon name={icon} size={16} color="onGradient" />
      </View>
      <AppText
        variant="heading"
        numberOfLines={1}
        // Long cuisines ("Malaysian", "Vietnamese") shrink to fit instead of being cut.
        adjustsFontSizeToFit
        minimumFontScale={0.7}
      >
        {value}
      </AppText>
      <AppText variant="caption" color="textMuted" numberOfLines={1}>
        {label}
      </AppText>
    </View>
  );
}

function RecipeDetailSkeleton({ onBack }: { onBack: () => void }) {
  const styles = useThemedStyles(createStyles);
  const insets = useSafeAreaInsets();
  const heroHeight = useHeroHeight();

  return (
    <View
      style={styles.root}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel="Loading recipe"
      testID="recipe-loading"
    >
      <FocusAwareStatusBar barStyle="light-content" />
      <Skeleton height={heroHeight} radius={0} />
      <View style={styles.sheet}>
        <Skeleton width="80%" height={32} />
        <Skeleton width="50%" height={20} />
        <Skeleton height={120} radius={radius.lg} />
        <Skeleton height={120} radius={radius.lg} />
      </View>
      <BackButton onPress={onBack} topInset={insets.top} />
    </View>
  );
}

type BackButtonProps = {
  onPress: () => void;
  /** Floats over the photo in a dark circle so it's visible on any image. */
  floating?: boolean;
  topInset?: number;
  /** Sits on a photo, so it needs the dark circle behind it. */
  onPhoto?: boolean;
};

function BackButton({ onPress, floating = true, topInset = 0, onPhoto = true }: BackButtonProps) {
  return (
    <View style={floating ? [styles.floating, { top: topInset + spacing.sm }] : styles.inline}>
      <IconButton
        icon="arrow-left"
        variant={floating && onPhoto ? 'scrim' : 'plain'}
        accessibilityLabel="Back"
        onPress={onPress}
        testID="recipe-back"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  centre: { flex: 1, justifyContent: 'center' },
  floating: { position: 'absolute', left: layout.screenGutter - spacing.xs },
  inline: { marginLeft: -spacing.sm },
});

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.background },
    content: { paddingBottom: spacing.xxl },
    actionDock: {
      paddingHorizontal: layout.screenGutter,
      paddingTop: spacing.xs,
      backgroundColor: colors.background,
    },
    // A floating rounded bar, matching the tab bar on the other screens.
    actionBar: {
      flexDirection: 'row',
      gap: spacing.sm,
      padding: spacing.sm,
      borderRadius: radius.pill,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.border,
      backgroundColor: colors.surface,
      ...shadows.raised,
    },
    action: { flex: 1 },
    header: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      justifyContent: 'center',
      // Room for the back button on the left, balanced on the right.
      paddingHorizontal: layout.screenGutter + layout.minTouchTarget + spacing.xs,
      backgroundColor: colors.background,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: colors.border,
    },
    headerTitle: { textAlign: 'center' },
    fill: { width: '100%', height: '100%' },
    // The content sheet slides up over the bottom of the photo.
    sheet: {
      marginTop: -radius.xl,
      paddingTop: spacing.xl,
      paddingHorizontal: layout.screenGutter,
      gap: spacing.xl,
      borderTopLeftRadius: radius.xl,
      borderTopRightRadius: radius.xl,
      backgroundColor: colors.background,
    },
    titleBlock: { gap: spacing.md },
    // Small spaced-out capitals above the name, like a magazine kicker.
    kicker: { letterSpacing: 1.5, fontSize: 12, marginBottom: -spacing.xs },
    stats: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.xs },
    stat: {
      flex: 1,
      alignItems: 'flex-start',
      gap: spacing.xs,
      padding: spacing.md,
      borderRadius: radius.lg,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    statIcon: {
      width: 32,
      height: 32,
      borderRadius: radius.pill,
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      backgroundColor: colors.gradientMiddle,
      marginBottom: spacing.xxs,
    },
    tags: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    section: { gap: spacing.md },
    sectionHeader: { gap: spacing.xxs },
    card: {
      paddingVertical: spacing.xs,
      borderRadius: radius.lg,
      backgroundColor: colors.surface,
    },
    steps: { gap: spacing.lg },
  });
