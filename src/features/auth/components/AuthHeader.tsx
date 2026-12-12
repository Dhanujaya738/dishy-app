import React from 'react';
import { Image, StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { Icon } from '@/components/Icon';
import { layout, radius, spacing, useThemedStyles, type ColorTokens } from '@/theme';

import { FoodWall } from './FoodWall';
import { GradientHeadline } from './GradientHeadline';

// The same bowl as the app icon, so the first screen matches the home screen icon.
const LOGO = require('@/assets/images/logo.png');
const LOGO_SIZE = 28;

type AuthHeaderProps = {
  /** The whole title as one sentence, for screen readers. */
  title: string;
  /** Small spaced-out capitals above the title. */
  eyebrow?: string;
  /** First line of the title, in plain type. */
  lead: string;
  /** Second line: these words take turns in the sunset gradient... */
  words: readonly string[];
  /** ...followed by this, in plain type. */
  tail?: string;
  subtitle: string;
  /** Smaller food wall, for the longer sign-up form. */
  compact?: boolean;
};

/**
 * Top of Sign in and Sign up: a drifting wall of food photos that runs edge
 * to edge under the status bar, the Dishy badge on top of it, and a big serif
 * title where the photos melt into the page.
 */
export function AuthHeader({
  title,
  eyebrow,
  lead,
  words,
  tail,
  subtitle,
  compact = false,
}: AuthHeaderProps) {
  const styles = useThemedStyles(createStyles);
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const wallHeight = Math.round(height * (compact ? 0.26 : 0.36)) + insets.top;

  return (
    <View style={styles.container}>
      <View style={styles.bleed}>
        <FoodWall height={wallHeight} topInset={insets.top}>
          <View style={styles.brandRow}>
            <View
              style={styles.brand}
              accessible
              accessibilityRole="header"
              accessibilityLabel="Dishy"
            >
              <Image source={LOGO} style={styles.logo} accessible={false} />
              <AppText variant="subtitle" color="onScrim">
                Dishy
              </AppText>
            </View>
          </View>
        </FoodWall>
      </View>
      <View style={styles.text}>
        {eyebrow ? (
          <Animated.View entering={FadeInDown.delay(150).duration(600)} style={styles.eyebrow}>
            <Icon name="star" size={12} color="primary" />
            <AppText variant="label" color="primary" style={styles.eyebrowText}>
              {eyebrow.toUpperCase()}
            </AppText>
          </Animated.View>
        ) : null}
        <Animated.View
          entering={FadeInDown.delay(300).duration(700)}
          accessible
          accessibilityRole="header"
          accessibilityLabel={title}
        >
          <AppText variant="display" style={styles.lead} importantForAccessibility="no">
            {lead}
          </AppText>
          <GradientHeadline words={words} tail={tail} />
        </Animated.View>
        <Animated.View entering={FadeInDown.delay(450).duration(700)}>
          <AppText color="textMuted">{subtitle}</AppText>
        </Animated.View>
      </View>
    </View>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    container: { gap: spacing.xs },
    // Cancel the screen's padding so the photos reach every edge.
    bleed: { marginHorizontal: -layout.screenGutter, marginTop: -spacing.lg },
    brandRow: { paddingHorizontal: layout.screenGutter, flexDirection: 'row' },
    // Dark glass pill, readable on any photo.
    brand: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      paddingLeft: spacing.xs,
      paddingRight: spacing.md,
      paddingVertical: spacing.xs,
      borderRadius: radius.pill,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.glassBorder,
      backgroundColor: colors.photoButton,
    },
    logo: { width: LOGO_SIZE, height: LOGO_SIZE, borderRadius: radius.sm },
    // Pulled up so the title sits where the photos fade into the page.
    text: { gap: spacing.xxs, marginTop: -spacing.xxxl - spacing.md },
    eyebrow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      marginBottom: spacing.xs,
    },
    eyebrowText: { letterSpacing: 1.6, fontSize: 12 },
    lead: { fontSize: 40, lineHeight: 46 },
  });
