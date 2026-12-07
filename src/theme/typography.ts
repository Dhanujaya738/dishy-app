import type { TextStyle } from 'react-native';

/**
 * Font files live in src/assets/fonts and are linked by react-native-asset.
 * On Android the family name is the file name, so the names below must match
 * the .ttf files exactly.
 */
export const fontFamily = {
  displaySemiBold: 'Fraunces-SemiBold',
  displayBold: 'Fraunces-Bold',
  regular: 'Inter-Regular',
  medium: 'Inter-Medium',
  semiBold: 'Inter-SemiBold',
  bold: 'Inter-Bold',
} as const;

/**
 * Named text styles. Screens pick a variant (`<AppText variant="title">`)
 * instead of setting font sizes by hand.
 * Body text is 15 and captions 13 at minimum, for readability.
 */
export const textVariants = {
  display: { fontFamily: fontFamily.displayBold, fontSize: 32, lineHeight: 38 },
  title: { fontFamily: fontFamily.displaySemiBold, fontSize: 24, lineHeight: 30 },
  heading: { fontFamily: fontFamily.semiBold, fontSize: 19, lineHeight: 26 },
  subtitle: { fontFamily: fontFamily.medium, fontSize: 16, lineHeight: 22 },
  body: { fontFamily: fontFamily.regular, fontSize: 15, lineHeight: 22 },
  bodyStrong: { fontFamily: fontFamily.semiBold, fontSize: 15, lineHeight: 22 },
  label: { fontFamily: fontFamily.medium, fontSize: 14, lineHeight: 20 },
  caption: { fontFamily: fontFamily.regular, fontSize: 13, lineHeight: 18 },
  button: { fontFamily: fontFamily.semiBold, fontSize: 16, lineHeight: 20 },
} satisfies Record<string, TextStyle>;

export type TextVariant = keyof typeof textVariants;
