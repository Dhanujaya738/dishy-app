/**
 * Colour tokens for Dishy.
 *
 * Components never use hex values directly: they read these tokens from
 * `useTheme().colors`, so light and dark mode stay consistent everywhere.
 * Every text/background pair used in the app is checked for WCAG AA
 * contrast in `__tests__/contrast.test.ts`.
 */

export type ColorTokens = {
  /** Screen background (champagne white in light mode, near black in dark mode). */
  background: string;
  /** Cards, sheets, inputs. */
  surface: string;
  /** Subtle filled areas: chips, skeletons, section backgrounds. */
  surfaceMuted: string;
  border: string;

  text: string;
  textMuted: string;

  /** Brand colour (gold). Text links, icons, outlines, selected chips, tab tint. */
  primary: string;
  primaryPressed: string;
  /** Text and icons drawn on top of `primary`. */
  onPrimary: string;
  /** Soft tint of the brand colour, e.g. selected chip background. */
  primarySoft: string;

  /** Ember accent: the saved heart and its burst. */
  accent: string;
  onAccent: string;

  /** Gold-to-amber gradient behind the main buttons and highlight badges. */
  gradientStart: string;
  gradientEnd: string;
  /** Text and icons drawn on the gradient (dark, so it reads on both ends). */
  onGradient: string;

  success: string;
  successSoft: string;
  error: string;
  errorSoft: string;

  skeleton: string;
  skeletonHighlight: string;
  /** Dim layer behind sheets and dialogs. */
  overlay: string;
  /** Transparent dark circle behind icons that sit on photos. */
  scrim: string;
  /** Darker scrim behind text on photos: white text stays above 4.5:1 even on a white photo. */
  scrimStrong: string;
  onScrim: string;

  /** Snackbar: the opposite of the page colours, so it stands out in both themes. */
  inverseSurface: string;
  onInverseSurface: string;
  /** Action text (e.g. Undo) on inverseSurface. */
  inversePrimary: string;
};

export const lightColors: ColorTokens = {
  background: '#FAF7F0',
  surface: '#FFFFFF',
  surfaceMuted: '#F1ECE0',
  border: '#E3DBC8',

  text: '#17150F',
  textMuted: '#5C5546',

  primary: '#7A5C14',
  primaryPressed: '#5F470E',
  onPrimary: '#FFFFFF',
  primarySoft: '#F5ECD3',

  accent: '#C2410C',
  onAccent: '#FFFFFF',

  gradientStart: '#E9C46A',
  gradientEnd: '#F4A261',
  onGradient: '#17150F',

  success: '#2A7349',
  successSoft: '#E3F3E8',
  error: '#B42318',
  errorSoft: '#FDE4E1',

  skeleton: '#EEE8DA',
  skeletonHighlight: '#F8F4EA',
  overlay: 'rgba(8, 8, 12, 0.5)',
  scrim: 'rgba(8, 8, 12, 0.55)',
  scrimStrong: 'rgba(8, 8, 12, 0.72)',
  onScrim: '#FFFFFF',

  inverseSurface: '#17150F',
  onInverseSurface: '#FAF7F0',
  inversePrimary: '#E9C46A',
};

export const darkColors: ColorTokens = {
  background: '#0B0B0F',
  surface: '#16161D',
  surfaceMuted: '#1F1F28',
  border: '#2C2C37',

  text: '#F5F1E8',
  textMuted: '#ABA597',

  primary: '#E9C46A',
  primaryPressed: '#D4AE52',
  onPrimary: '#17150F',
  primarySoft: '#2B2516',

  accent: '#FF7A59',
  onAccent: '#17150F',

  gradientStart: '#E9C46A',
  gradientEnd: '#F4A261',
  onGradient: '#17150F',

  success: '#6FCF97',
  successSoft: '#132A1E',
  error: '#FF8A80',
  errorSoft: '#3A1715',

  skeleton: '#1C1C24',
  skeletonHighlight: '#282832',
  overlay: 'rgba(0, 0, 0, 0.65)',
  scrim: 'rgba(0, 0, 0, 0.55)',
  scrimStrong: 'rgba(0, 0, 0, 0.72)',
  onScrim: '#FFFFFF',

  inverseSurface: '#F5F1E8',
  onInverseSurface: '#17150F',
  inversePrimary: '#7A5C14',
};
