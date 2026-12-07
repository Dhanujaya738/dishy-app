import React from 'react';
import { Text, type TextProps } from 'react-native';

import { layout, textVariants, useTheme, type ColorTokens, type TextVariant } from '@/theme';

export type AppTextProps = TextProps & {
  variant?: TextVariant;
  /** A theme colour token. Defaults to the main text colour. */
  color?: keyof ColorTokens;
  align?: 'auto' | 'left' | 'center' | 'right';
};

/**
 * All text in the app goes through AppText, so fonts and sizes come from the
 * typography tokens. It respects the user's font-size setting, capped at
 * `layout.maxFontScale` so layouts don't break.
 */
export function AppText({ variant = 'body', color = 'text', align, style, ...rest }: AppTextProps) {
  const { colors } = useTheme();
  return (
    <Text
      maxFontSizeMultiplier={layout.maxFontScale}
      {...rest}
      style={[
        textVariants[variant],
        { color: colors[color] },
        align && { textAlign: align },
        style,
      ]}
    />
  );
}
