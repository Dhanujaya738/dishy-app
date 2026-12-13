import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated, { FadeInDown, FadeOutDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { layout, radius, shadows, spacing, useThemedStyles, type ColorTokens } from '@/theme';

type SnackbarProps = {
  message: string;
  actionLabel?: string;
  onAction: () => void;
  /** Height of the bar at the bottom of the screen (tab bar or a screen's own bar), 0 if none. */
  offset?: number;
};

/**
 * Short message at the bottom, just above the tab bar. Slides in and out
 * (Reanimated skips the motion when the phone's "reduce motion" is on).
 */
export function Snackbar({ message, actionLabel, onAction, offset = 0 }: SnackbarProps) {
  const styles = useThemedStyles(createStyles);
  const insets = useSafeAreaInsets();

  return (
    <Animated.View
      entering={FadeInDown.duration(200)}
      exiting={FadeOutDown.duration(150)}
      accessibilityLiveRegion="polite"
      testID="snackbar"
      style={[styles.bar, { bottom: (offset > 0 ? offset : insets.bottom) + spacing.sm }]}
    >
      <AppText style={styles.message} numberOfLines={2}>
        {message}
      </AppText>
      {actionLabel ? (
        <Pressable
          onPress={onAction}
          accessibilityRole="button"
          accessibilityLabel={actionLabel}
          hitSlop={8}
          testID="snackbar-action"
          style={({ pressed }) => [styles.action, pressed && styles.pressed]}
        >
          <AppText variant="bodyStrong" style={styles.actionText}>
            {actionLabel}
          </AppText>
        </Pressable>
      ) : null}
    </Animated.View>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    bar: {
      position: 'absolute',
      left: layout.screenGutter,
      right: layout.screenGutter,
      minHeight: layout.minTouchTarget,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      paddingLeft: spacing.lg,
      paddingRight: spacing.xs,
      paddingVertical: spacing.xs,
      borderRadius: radius.md,
      backgroundColor: colors.inverseSurface,
      ...shadows.card,
    },
    message: { flex: 1, color: colors.onInverseSurface, paddingVertical: spacing.sm },
    action: {
      minHeight: layout.minTouchTarget,
      justifyContent: 'center',
      paddingHorizontal: spacing.md,
      borderRadius: radius.sm,
    },
    actionText: { color: colors.inversePrimary },
    pressed: { opacity: 0.7 },
  });
