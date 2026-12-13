import React, { useCallback, useState } from 'react';
import { StyleSheet, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useThemedStyles, type ColorTokens } from '@/theme';

/** How far the list must scroll before the strip appears. */
const THRESHOLD = 8;

/**
 * For screens whose list scrolls under the status bar (edge to edge). At the
 * top the status bar shows the screen's own backdrop; once you scroll, a
 * solid strip fades in behind it, so content never looks cut off by the clock
 * and battery icons.
 *
 * Usage: give the list `onScroll` and `scrollEventThrottle={16}`, add
 * `topInset` to its top padding, and render `scrim` after the list.
 */
export function useStatusBarScrim() {
  const styles = useThemedStyles(createStyles);
  const insets = useSafeAreaInsets();
  const [scrolled, setScrolled] = useState(false);

  // Only flips when crossing the threshold; React skips the render otherwise.
  const onScroll = useCallback((event: NativeSyntheticEvent<NativeScrollEvent>) => {
    setScrolled(event.nativeEvent.contentOffset.y > THRESHOLD);
  }, []);

  const scrim = scrolled ? (
    <Animated.View
      entering={FadeIn.duration(160)}
      exiting={FadeOut.duration(160)}
      pointerEvents="none"
      style={[styles.scrim, { height: insets.top }]}
    />
  ) : null;

  return { onScroll, scrim, topInset: insets.top };
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    scrim: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      backgroundColor: colors.background,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: colors.border,
    },
  });
