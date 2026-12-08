import { DarkTheme, DefaultTheme, type Theme } from '@react-navigation/native';

import { fontFamily, type ColorTokens } from '@/theme';

/**
 * React Navigation draws its own backgrounds, headers and tab bar. Feeding it
 * our tokens stops white flashes between screens in dark mode.
 */
export function buildNavigationTheme(colors: ColorTokens, isDark: boolean): Theme {
  const base = isDark ? DarkTheme : DefaultTheme;
  return {
    ...base,
    dark: isDark,
    colors: {
      ...base.colors,
      primary: colors.primary,
      background: colors.background,
      card: colors.surface,
      text: colors.text,
      border: colors.border,
      notification: colors.accent,
    },
    fonts: {
      regular: { fontFamily: fontFamily.regular, fontWeight: 'normal' },
      medium: { fontFamily: fontFamily.medium, fontWeight: 'normal' },
      bold: { fontFamily: fontFamily.semiBold, fontWeight: 'normal' },
      heavy: { fontFamily: fontFamily.bold, fontWeight: 'normal' },
    },
  };
}
