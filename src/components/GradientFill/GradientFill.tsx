import React, { useId } from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

import { flavourColors, useTheme, type Flavour } from '@/theme';

/** Colour stops of the sunset gradient, or of a food flavour's gradient. */
export function useGradientStops(flavour?: Flavour): Array<[number, string]> {
  const { colors, mode } = useTheme();
  if (flavour) {
    const tint = flavourColors(flavour, mode);
    return [
      [0, tint.from],
      [1, tint.to],
    ];
  }
  return [
    [0, colors.gradientStart],
    [0.5, colors.gradientMiddle],
    [1, colors.gradientEnd],
  ];
}

/**
 * The sunset brand gradient (ember -> raspberry -> violet), or one of the
 * food "flavour" gradients (see theme/flavours.ts), drawn behind its
 * parent's content.
 * Put it first inside a View with `overflow: 'hidden'` and a border radius;
 * it fills the whole parent and ignores touches.
 */
export function GradientFill({ flavour }: { flavour?: Flavour } = {}) {
  const stops = useGradientStops(flavour);
  // Every gradient needs its own id, or two buttons on one screen would share one.
  const id = `sunset-${useId().replace(/:/g, '')}`;
  return (
    <Svg style={StyleSheet.absoluteFill} pointerEvents="none" accessible={false}>
      <Defs>
        <LinearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          {stops.map(([offset, color]) => (
            <Stop key={offset} offset={offset} stopColor={color} />
          ))}
        </LinearGradient>
      </Defs>
      <Rect width="100%" height="100%" fill={`url(#${id})`} />
    </Svg>
  );
}

type PhotoFadeProps = {
  /** Which edge is darkest. */
  edge: 'top' | 'bottom';
  height: number | `${number}%`;
  /** Opacity of the dark edge, 0-1. */
  strength?: number;
  /** Fade colour. Dark by default; pass the screen background to melt a photo into the page. */
  color?: string;
};

/**
 * A dark fade from one edge to clear, laid over photos so white text, the
 * status bar icons and buttons stay readable on any picture. A soft fade
 * looks far better than a hard dark band, and it also hides soft edges on
 * low-resolution API photos.
 * (Some phones, like Xiaomi's HyperOS, tint the status bar icons by what is
 * under them, so a bright photo would turn them dark without this.)
 */
export function PhotoFade({ edge, height, strength = 0.5, color = '#0A0612' }: PhotoFadeProps) {
  const id = `fade-${useId().replace(/:/g, '')}`;
  const top = edge === 'top';

  return (
    <Svg
      style={[styles.fill, top ? styles.top : styles.bottom, { height }]}
      pointerEvents="none"
      accessible={false}
    >
      <Defs>
        <LinearGradient id={id} x1="0" y1={top ? '0' : '1'} x2="0" y2={top ? '1' : '0'}>
          <Stop offset="0" stopColor={color} stopOpacity={strength} />
          <Stop offset="0.3" stopColor={color} stopOpacity={strength * 0.85} />
          <Stop offset="0.65" stopColor={color} stopOpacity={strength * 0.35} />
          <Stop offset="1" stopColor={color} stopOpacity={0} />
        </LinearGradient>
      </Defs>
      <Rect width="100%" height="100%" fill={`url(#${id})`} />
    </Svg>
  );
}

const styles = StyleSheet.create({
  fill: { position: 'absolute', left: 0, right: 0 },
  top: { top: 0 },
  bottom: { bottom: 0 },
});
