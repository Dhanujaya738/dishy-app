import React from 'react';
import { Image, StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

import { AppText } from '@/components/AppText';
import { GradientFill } from '@/components/GradientFill';
import { Screen } from '@/components/Screen';
import {
  ColorModeScope,
  layout,
  shadows,
  spacing,
  useTheme,
  useThemedStyles,
  type ColorTokens,
} from '@/theme';

import { FoodWall } from './FoodWall';

// The same bowl as the app icon, so the first screen matches the home screen icon.
const LOGO = require('@/assets/images/logo.png');
const HERO_LOGO = 76;
/** How far above the content the photos fade out. */
const SCRIM_RISE = 170;

type AuthLayoutProps = {
  /** Short, warm headline, e.g. "Good food starts here." */
  title: string;
  /** Part of the title to set in the brand colour. */
  accent: string;
  subtitle: string;
  /** Less photo above the form, for the longer sign-up form. */
  compact?: boolean;
  /** The form: banners, fields, buttons, footer link. */
  children: React.ReactNode;
};

/**
 * Shared look of Sign in and Sign up. Always dark, like a film poster: a
 * drifting wall of food photos fills the top and fades into the page, the
 * app icon sits in a gradient ring where they meet, and a centred headline
 * and the form sit on solid colour below, so every word is easy to read.
 */
export function AuthLayout(props: AuthLayoutProps) {
  return (
    <ColorModeScope mode="dark">
      <AuthLayoutContent {...props} />
    </ColorModeScope>
  );
}

function AuthLayoutContent({
  title,
  accent,
  subtitle,
  compact = false,
  children,
}: AuthLayoutProps) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const [before = '', after = ''] = title.split(accent);
  // Photo space above the app icon.
  const photoSpace = Math.round(height * (compact ? 0.2 : 0.36));

  const heading = (
    <View style={styles.heading}>
      <Animated.View entering={FadeInDown.delay(150).duration(700)}>
        <AppText
          variant="display"
          accessibilityRole="header"
          style={[styles.title, styles.centered]}
        >
          {before}
          <AppText variant="display" color="primary" style={styles.title}>
            {accent}
          </AppText>
          {after}
        </AppText>
      </Animated.View>
      <Animated.View entering={FadeInDown.delay(300).duration(700)}>
        <AppText color="textMuted" style={[styles.subtitle, styles.centered]}>
          {subtitle}
        </AppText>
      </Animated.View>
    </View>
  );

  return (
    <Screen
      scrollable
      keyboardAvoiding
      padded={false}
      edges={['bottom', 'left', 'right']}
      lightStatusBar
      backdrop={
        <View style={StyleSheet.absoluteFill}>
          <FoodWall height={height + insets.top} topInset={insets.top} fadeBottom={false} />
        </View>
      }
    >
      {/* Photo space: grows so the content sits at the bottom on tall phones. */}
      <View style={[styles.photoSpace, { minHeight: photoSpace }]} />

      <View style={styles.panel}>
        <View style={styles.scrim} pointerEvents="none">
          <Svg style={styles.scrimFade} accessible={false}>
            <Defs>
              <LinearGradient id="authScrim" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor={colors.background} stopOpacity={0} />
                <Stop offset="0.35" stopColor={colors.background} stopOpacity={0.45} />
                <Stop offset="0.7" stopColor={colors.background} stopOpacity={0.88} />
                <Stop offset="1" stopColor={colors.background} stopOpacity={1} />
              </LinearGradient>
            </Defs>
            <Rect width="100%" height="100%" fill="url(#authScrim)" />
          </Svg>
          <View style={styles.scrimSolid} />
        </View>
        <View style={styles.inner}>
          {/* The app icon in a gradient ring, sitting where the photos end. */}
          <Animated.View
            entering={FadeInUp.duration(700)}
            style={styles.heroLogoRing}
            accessible
            accessibilityRole="header"
            accessibilityLabel="Dishy"
          >
            <GradientFill />
            <Image source={LOGO} style={styles.heroLogo} accessible={false} />
          </Animated.View>
          {heading}
          {children}
        </View>
      </View>
    </Screen>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    photoSpace: { flexGrow: 1 },
    // Photos fade into the page; everything below is centred.
    panel: {
      paddingHorizontal: layout.screenGutter,
      paddingBottom: spacing.lg,
    },
    scrim: { position: 'absolute', top: -SCRIM_RISE, left: 0, right: 0, bottom: 0 },
    // Overlaps the solid block by 2px so no seam line shows between them.
    scrimFade: { height: SCRIM_RISE + 2, marginBottom: -2 },
    scrimSolid: { flex: 1, backgroundColor: colors.background },
    heroLogoRing: {
      alignSelf: 'center',
      width: HERO_LOGO + 8,
      height: HERO_LOGO + 8,
      borderRadius: (HERO_LOGO + 8) * 0.28,
      marginTop: -(HERO_LOGO / 2) - spacing.xl,
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      ...shadows.raised,
    },
    heroLogo: { width: HERO_LOGO, height: HERO_LOGO, borderRadius: HERO_LOGO * 0.26 },
    // Forms stay a comfortable width on tablets instead of stretching edge to edge.
    inner: { gap: spacing.xl, width: '100%', maxWidth: 480, alignSelf: 'center' },
    heading: { gap: spacing.sm },
    centered: { textAlign: 'center' },
    title: { fontSize: 40, lineHeight: 46, letterSpacing: -0.5 },
    subtitle: { fontSize: 16, lineHeight: 24 },
  });
