/**
 * Colour tokens for Dishy.
 *
 * Components never use hex values directly: they read these tokens from
 * `useTheme().colors`, so light and dark mode stay consistent everywhere.
 * Every text/background pair used in the app is checked for WCAG AA
 * contrast in `__tests__/contrast.test.ts`.
 */

export type ColorTokens = {
  /** Screen background (warm cream in light mode). */
  background: string;
  /** Cards, sheets, inputs. */
  surface: string;
  /** Subtle filled areas: chips, skeletons, section backgrounds. */
  surfaceMuted: string;
  border: string;

  text: string;
  textMuted: string;

  /** Brand colour (paprika). Buttons, selected chips, links. */
  primary: string;
  primaryPressed: string;
  /** Text and icons drawn on top of `primary`. */
  onPrimary: string;
  /** Soft tint of the brand colour, e.g. selected chip background. */
  primarySoft: string;

  /** Saffron accent: badges and highlights only, never text on cream. */
  accent: string;
  onAccent: string;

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
  background: '#FFF8F2',
  surface: '#FFFFFF',
  surfaceMuted: '#F5EBE0',
  border: '#E8D9C9',

  text: '#2A1B12',
  textMuted: '#6B5546',

  primary: '#B93A1F',
  primaryPressed: '#9A2F18',
  onPrimary: '#FFFFFF',
  primarySoft: '#FCE5DB',

  accent: '#F2A541',
  onAccent: '#2A1B12',

  success: '#2A7349',
  successSoft: '#E3F3E8',
  error: '#B42318',
  errorSoft: '#FDE4E1',

  skeleton: '#EFE3D6',
  skeletonHighlight: '#F9F1E9',
  overlay: 'rgba(20, 12, 8, 0.45)',
  scrim: 'rgba(20, 12, 8, 0.55)',
  scrimStrong: 'rgba(20, 12, 8, 0.72)',
  onScrim: '#FFFFFF',

  inverseSurface: '#2A1B12',
  onInverseSurface: '#FFF8F2',
  inversePrimary: '#FF8A65',
};

export const darkColors: ColorTokens = {
  background: '#15100C',
  surface: '#211912',
  surfaceMuted: '#2C221A',
  border: '#3B2F26',

  text: '#F8EEE5',
  textMuted: '#C2AE9E',

  primary: '#FF8A65',
  primaryPressed: '#F0714A',
  onPrimary: '#1F0E07',
  primarySoft: '#3A2119',

  accent: '#F2A541',
  onAccent: '#1F0E07',

  success: '#6FCF97',
  successSoft: '#17301F',
  error: '#FF8A80',
  errorSoft: '#3D1A17',

  skeleton: '#2C221A',
  skeletonHighlight: '#3A2E25',
  overlay: 'rgba(0, 0, 0, 0.6)',
  scrim: 'rgba(0, 0, 0, 0.55)',
  scrimStrong: 'rgba(0, 0, 0, 0.72)',
  onScrim: '#FFFFFF',

  inverseSurface: '#F8EEE5',
  onInverseSurface: '#2A1B12',
  inversePrimary: '#B93A1F',
};
