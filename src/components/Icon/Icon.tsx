import React from 'react';
import { Feather, type FeatherIconName } from '@react-native-vector-icons/feather';

import { flavourColors, useTheme, type ColorTokens, type Flavour } from '@/theme';

export type IconName = FeatherIconName;

type IconProps = {
  name: IconName;
  size?: number;
  /** A theme colour token, so icons follow light/dark mode automatically. */
  color?: keyof ColorTokens;
  /** A food flavour's text colour instead (see theme/flavours.ts). Wins over `color`. */
  flavour?: Flavour;
};

/**
 * The only way the app draws icons. Wrapping Feather here means every icon
 * uses theme colours, and switching icon sets later is a one-file change.
 * Icons are decorative: the button around them carries the accessibility label.
 */
export function Icon({ name, size = 22, color = 'text', flavour }: IconProps) {
  const { colors, mode } = useTheme();
  return (
    <Feather
      name={name}
      size={size}
      color={flavour ? flavourColors(flavour, mode).text : colors[color]}
      accessible={false}
      importantForAccessibility="no"
    />
  );
}
