import React from 'react';
import { Text, type TextProps } from 'react-native';

import {
  flavourColors,
  layout,
  textVariants,
  useTheme,
  type ColorTokens,
  type Flavour,
  type TextVariant,
} from '@/theme';

export type AppTextProps = TextProps & {
  variant?: TextVariant;
  /** A theme colour token. Defaults to the main text colour. */
  color?: keyof ColorTokens;
  /** A food flavour's text colour instead (see theme/flavours.ts). Wins over `color`. */
  flavour?: Flavour;
  align?: 'auto' | 'left' | 'center' | 'right';
};

/**
 * All text in the app goes through AppText, so fonts and sizes come from the
 * typography tokens. It respects the user's font-size setting, capped at
 * `layout.maxFontScale` so layouts don't break.
 */
export function AppText({
  variant = 'body',
  color = 'text',
  flavour,
  align,
  style,
  ...rest
}: AppTextProps) {
  const { colors, mode } = useTheme();
  const textColor = flavour ? flavourColors(flavour, mode).text : colors[color];
  return (
    <Text
      maxFontSizeMultiplier={layout.maxFontScale}
      {...rest}
      style={[textVariants[variant], { color: textColor }, align && { textAlign: align }, style]}
    />
  );
}
