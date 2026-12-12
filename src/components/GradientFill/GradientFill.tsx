import React, { useId } from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

import { useTheme } from '@/theme';

/**
 * The gold-to-amber brand gradient, drawn behind its parent's content.
 * Put it first inside a View with `overflow: 'hidden'` and a border radius;
 * it fills the whole parent and ignores touches.
 */
export function GradientFill() {
  const { colors } = useTheme();
  // Every gradient needs its own id, or two buttons on one screen would share one.
  const id = `gold-${useId().replace(/:/g, '')}`;

  return (
    <Svg style={StyleSheet.absoluteFill} pointerEvents="none" accessible={false}>
      <Defs>
        <LinearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor={colors.gradientStart} />
          <Stop offset="1" stopColor={colors.gradientEnd} />
        </LinearGradient>
      </Defs>
      <Rect width="100%" height="100%" fill={`url(#${id})`} />
    </Svg>
  );
}

/**
 * A dark fade from the top edge down to clear, laid over photos so the
 * status bar icons and the back button stay readable on bright pictures.
 * (Some phones, like Xiaomi's HyperOS, also tint the icons by what is under
 * them, so a bright photo would turn them dark.)
 */
export function TopScrim({ height }: { height: number }) {
  const id = `scrim-${useId().replace(/:/g, '')}`;

  return (
    <Svg style={[styles.top, { height }]} pointerEvents="none" accessible={false}>
      <Defs>
        <LinearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#000000" stopOpacity={0.5} />
          <Stop offset="1" stopColor="#000000" stopOpacity={0} />
        </LinearGradient>
      </Defs>
      <Rect width="100%" height="100%" fill={`url(#${id})`} />
    </Svg>
  );
}

const styles = StyleSheet.create({
  top: { position: 'absolute', top: 0, left: 0, right: 0 },
});
