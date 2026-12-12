import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { GradientRing } from '@/components/GradientFill';
import { radius, spacing, useThemedStyles, type ColorTokens } from '@/theme';

// The same bowl as the app icon, so the first screen matches the home screen icon.
const LOGO = require('@/assets/images/logo.png');
const LOGO_SIZE = 40;

/**
 * Three dishes floating above the title, a taste of what's inside. They are
 * TheMealDB's category cut-outs; if they can't load (offline) the plain
 * circles still look fine.
 */
const DISHES = [
  { key: 'pasta', size: 64, url: 'https://www.themealdb.com/images/category/pasta.png' },
  { key: 'dessert', size: 84, url: 'https://www.themealdb.com/images/category/dessert.png' },
  { key: 'seafood', size: 64, url: 'https://www.themealdb.com/images/category/seafood.png' },
];

type AuthHeaderProps = {
  title: string;
  subtitle: string;
};

/** Brand mark, a little plate of dishes and the screen title, shared by Sign in and Sign up. */
export function AuthHeader({ title, subtitle }: AuthHeaderProps) {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.container}>
      <View style={styles.brand} accessible accessibilityRole="header" accessibilityLabel="Dishy">
        <Image source={LOGO} style={styles.logo} accessible={false} />
        <AppText variant="title" color="primary">
          Dishy
        </AppText>
      </View>

      <View style={styles.dishes} importantForAccessibility="no-hide-descendants">
        {DISHES.map((dish, index) => {
          const middle = index === 1;
          const plate = (
            <View style={[styles.plate, { width: dish.size, height: dish.size }]}>
              <Image
                source={{ uri: dish.url }}
                style={{ width: dish.size * 0.9, height: dish.size * 0.9 * 0.625 }}
                resizeMode="contain"
                accessible={false}
              />
            </View>
          );
          return (
            <View key={dish.key} style={[styles.dish, middle ? styles.middle : styles.side]}>
              <GradientRing active={middle} thickness={2.5} gap={3}>
                {plate}
              </GradientRing>
            </View>
          );
        })}
      </View>

      <View style={styles.text}>
        <AppText variant="display" accessibilityRole="header">
          {title}
        </AppText>
        <AppText color="textMuted">{subtitle}</AppText>
      </View>
    </View>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    container: { gap: spacing.xl },
    brand: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    logo: { width: LOGO_SIZE, height: LOGO_SIZE },
    text: { gap: spacing.xs },
    dishes: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
    dish: { borderRadius: radius.pill },
    // The side plates tuck behind the middle one.
    side: { marginHorizontal: -spacing.md, opacity: 0.95 },
    middle: { zIndex: 1, elevation: 2 },
    plate: {
      borderRadius: radius.pill,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
  });
