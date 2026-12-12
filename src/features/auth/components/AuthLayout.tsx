import React from 'react';
import { Image, StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

import { AppText } from '@/components/AppText';
import { Screen } from '@/components/Screen';
import {
  ColorModeScope,
  layout,
  radius,
  spacing,
  useTheme,
  useThemedStyles,
  type ColorTokens,
} from '@/theme';

import { FoodWall } from './FoodWall';

// The same bowl as the app icon, so the first screen matches the home screen icon.
const LOGO = require('@/assets/images/logo.png');
const LOGO_SIZE = 30;
/** How far above the title the photos fade out. The text itself always sits on solid colour. */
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
 * Shared look of Sign in and Sign up, like a film poster: a drifting wall of
 * food photos fills the top, fades out, and a calm serif headline (one accent
 * word in the brand colour) and the form sit on solid colour below it, so
 * the text is always clean and easy to read. Always dark, in both app themes, so the
 * photos glow instead of being washed out by a pale page.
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
  // Photo space left clear above the title.
  const photoSpace = Math.round(height * (compact ? 0.14 : 0.26));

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
      <View style={[styles.top, { paddingTop: insets.top + spacing.md, minHeight: photoSpace }]}>
        <View style={styles.brand} accessible accessibilityRole="header" accessibilityLabel="Dishy">
          <Image source={LOGO} style={styles.logo} accessible={false} />
          <AppText variant="subtitle" color="onScrim">
            Dishy
          </AppText>
        </View>
      </View>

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
          <View style={styles.heading}>
            <Animated.View entering={FadeInDown.delay(150).duration(700)}>
              <AppText variant="display" accessibilityRole="header" style={styles.title}>
                {before}
                <AppText variant="display" color="primary" style={styles.title}>
                  {accent}
                </AppText>
                {after}
              </AppText>
            </Animated.View>
            <Animated.View entering={FadeInDown.delay(300).duration(700)}>
              <AppText color="textMuted" style={styles.subtitle}>
                {subtitle}
              </AppText>
            </Animated.View>
          </View>
          {children}
        </View>
      </View>
    </Screen>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    // Grows to push the form to the bottom of the screen. Above the scrim, so
    // the badge stays bright even when the scrim reaches it (sign-up).
    top: {
      flexGrow: 1,
      paddingHorizontal: layout.screenGutter,
      alignItems: 'flex-start',
      zIndex: 1,
    },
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
    panel: {
      paddingHorizontal: layout.screenGutter,
      paddingTop: spacing.md,
      paddingBottom: spacing.lg,
    },
    // Photos fade out above the title; solid page colour from the title down.
    scrim: { position: 'absolute', top: -SCRIM_RISE, left: 0, right: 0, bottom: 0 },
    // Overlaps the solid block by 2px so no seam line shows between them.
    scrimFade: { height: SCRIM_RISE + 2, marginBottom: -2 },
    scrimSolid: { flex: 1, backgroundColor: colors.background },
    // Forms stay a comfortable width on tablets instead of stretching edge to edge.
    inner: { gap: spacing.xl, width: '100%', maxWidth: 480, alignSelf: 'center' },
    heading: { gap: spacing.sm },
    title: { fontSize: 40, lineHeight: 46, letterSpacing: -0.5 },
    subtitle: { fontSize: 16, lineHeight: 24 },
  });
