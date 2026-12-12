import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';

import { AppText } from '@/components/AppText';
import {
  layout,
  radius,
  shadows,
  spacing,
  useTheme,
  useThemedStyles,
  type ColorTokens,
} from '@/theme';

import { FAVOURITES_TEXT } from '../constants';

type FavouriteButtonProps = {
  saved: boolean;
  onPress: () => void;
  /**
   * `card`: round heart on a plain surface. `overlay`: round heart in a dark
   * glass circle, for sitting on top of a photo. `bar`: "Save" / "Saved"
   * button with a label.
   */
  variant?: 'card' | 'overlay' | 'bar';
  /** Used for the screen-reader label on the round version. */
  recipeName: string;
  testID?: string;
};

const BURST_DOTS = 6;
const BURST_DISTANCE = 22;

/**
 * Heart that pops and bursts when a recipe is saved (Reanimated, runs on the
 * UI thread). Removing has no burst: celebrating a removal would feel odd.
 */
export function FavouriteButton({
  saved,
  onPress,
  variant = 'card',
  recipeName,
  testID,
}: FavouriteButtonProps) {
  const styles = useThemedStyles(createStyles);
  const { colors } = useTheme();
  const reduceMotion = useReducedMotion();
  const scale = useSharedValue(1);
  const burst = useSharedValue(0);

  const handlePress = () => {
    if (!saved && !reduceMotion) {
      scale.value = withSequence(
        withTiming(1.35, { duration: 120 }),
        withSpring(1, { damping: 8, stiffness: 260 }),
      );
      burst.value = 0;
      burst.value = withTiming(1, { duration: 450 });
    }
    onPress();
  };

  const heartStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  const ringStyle = useAnimatedStyle(() => ({
    opacity: burst.value === 0 ? 0 : 1 - burst.value,
    transform: [{ scale: 0.6 + burst.value }],
  }));

  const iconSize = variant === 'bar' ? 22 : 20;
  const idleColor = variant === 'overlay' ? colors.onScrim : colors.text;
  const heart = (
    <View style={styles.heartBox}>
      <Animated.View pointerEvents="none" style={[styles.ring, ringStyle]} />
      {Array.from({ length: BURST_DOTS }, (_, i) => (
        <BurstDot key={i} progress={burst} angle={(i / BURST_DOTS) * 2 * Math.PI} />
      ))}
      <Animated.View style={heartStyle}>
        <Ionicons
          name={saved ? 'heart' : 'heart-outline'}
          size={iconSize}
          color={saved ? colors.accent : idleColor}
          accessible={false}
          importantForAccessibility="no"
        />
      </Animated.View>
    </View>
  );

  if (variant === 'bar') {
    const label = saved ? FAVOURITES_TEXT.savedLabel : FAVOURITES_TEXT.save;
    return (
      <Pressable
        onPress={handlePress}
        accessibilityRole="togglebutton"
        accessibilityLabel={label}
        accessibilityState={{ checked: saved }}
        testID={testID}
        style={({ pressed }) => [styles.bar, saved && styles.barSaved, pressed && styles.pressed]}
      >
        {heart}
        <AppText variant="bodyStrong" color="primary">
          {label}
        </AppText>
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={handlePress}
      accessibilityRole="togglebutton"
      accessibilityLabel={FAVOURITES_TEXT.saveRecipe(recipeName)}
      accessibilityState={{ checked: saved }}
      // 36 dp circle + 6 dp on each side = the 48 dp minimum touch target.
      hitSlop={6}
      testID={testID}
      style={({ pressed }) => [
        styles.round,
        variant === 'overlay' && styles.overlay,
        pressed && styles.pressed,
      ]}
    >
      {heart}
    </Pressable>
  );
}

function BurstDot({ progress, angle }: { progress: SharedValue<number>; angle: number }) {
  const styles = useThemedStyles(createStyles);
  const dotStyle = useAnimatedStyle(() => {
    const distance = progress.value * BURST_DISTANCE;
    return {
      opacity: progress.value === 0 ? 0 : 1 - progress.value,
      transform: [
        { translateX: Math.cos(angle) * distance },
        { translateY: Math.sin(angle) * distance },
      ],
    };
  });
  return <Animated.View pointerEvents="none" style={[styles.dot, dotStyle]} />;
}

const ROUND_SIZE = 36;

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    heartBox: { width: 24, height: 24, alignItems: 'center', justifyContent: 'center' },
    ring: {
      position: 'absolute',
      width: 32,
      height: 32,
      borderRadius: 16,
      borderWidth: 2,
      borderColor: colors.accent,
    },
    dot: {
      position: 'absolute',
      width: 6,
      height: 6,
      borderRadius: 3,
      backgroundColor: colors.accent,
    },
    round: {
      width: ROUND_SIZE,
      height: ROUND_SIZE,
      borderRadius: radius.pill,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surface,
      ...shadows.card,
    },
    overlay: {
      backgroundColor: colors.photoButton,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.glassBorder,
      shadowOpacity: 0,
      elevation: 0,
    },
    bar: {
      minHeight: layout.minTouchTarget,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.sm,
      paddingHorizontal: spacing.lg,
      borderRadius: radius.pill,
      borderWidth: 1.5,
      borderColor: colors.primary,
    },
    barSaved: { backgroundColor: colors.primarySoft },
    pressed: { opacity: 0.75 },
  });
