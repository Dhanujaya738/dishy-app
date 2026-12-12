/**
 * Colour tokens for Dishy.
 *
 * Components never use hex values directly: they read these tokens from
 * `useTheme().colors`, so light and dark mode stay consistent everywhere.
 * Every text/background pair used in the app is checked for WCAG AA
 * contrast in `__tests__/contrast.test.ts`.
 */

export type ColorTokens = {
  /** Screen background (lavender white in light mode, deep plum black in dark mode). */
  background: string;
  /** Cards, sheets, inputs. */
  surface: string;
  /** Subtle filled areas: chips, skeletons, section backgrounds. */
  surfaceMuted: string;
  border: string;

  text: string;
  textMuted: string;

  /** Brand colour (raspberry / rose). Text links, icons, outlines, tab tint. */
  primary: string;
  primaryPressed: string;
  /** Text and icons drawn on top of `primary`. */
  onPrimary: string;
  /** Soft tint of the brand colour, e.g. selected chip background. */
  primarySoft: string;

  /** Rose-red accent: the saved heart and its burst. */
  accent: string;
  onAccent: string;

  /**
   * The "sunset" brand gradient (ember -> raspberry -> violet) behind the main
   * buttons, selected chips, badges and the avatar.
   */
  gradientStart: string;
  gradientMiddle: string;
  gradientEnd: string;
  /** Text and icons drawn on the gradient (white passes AA on all three stops). */
  onGradient: string;

  /** Frosted "glass" fill and hairline edge for pills that sit on photos. */
  glass: string;
  glassBorder: string;
  /** Dark see-through circle behind buttons on photos (heart, back, share). */
  photoButton: string;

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
  background: '#FBF8FF',
  surface: '#FFFFFF',
  surfaceMuted: '#F3EEFA',
  border: '#E6DEF2',

  text: '#1A1225',
  textMuted: '#5E5470',

  primary: '#C2185B',
  primaryPressed: '#A3134C',
  onPrimary: '#FFFFFF',
  primarySoft: '#FCE4EF',

  accent: '#E11D48',
  onAccent: '#FFFFFF',

  gradientStart: '#D63B1F',
  gradientMiddle: '#E0245E',
  gradientEnd: '#8B2CF5',
  onGradient: '#FFFFFF',

  glass: 'rgba(255, 255, 255, 0.2)',
  glassBorder: 'rgba(255, 255, 255, 0.45)',
  photoButton: 'rgba(14, 8, 22, 0.42)',

  success: '#2A7349',
  successSoft: '#E3F3E8',
  error: '#B42318',
  errorSoft: '#FDE4E1',

  skeleton: '#EEE8F6',
  skeletonHighlight: '#F8F4FC',
  overlay: 'rgba(20, 10, 30, 0.5)',
  scrim: 'rgba(14, 8, 22, 0.55)',
  scrimStrong: 'rgba(14, 8, 22, 0.72)',
  onScrim: '#FFFFFF',

  inverseSurface: '#1A1225',
  onInverseSurface: '#FBF8FF',
  inversePrimary: '#FF6B8B',
};

export const darkColors: ColorTokens = {
  background: '#0C0A12',
  surface: '#16131F',
  surfaceMuted: '#1F1A2B',
  border: '#2C2540',

  text: '#F8F5FF',
  textMuted: '#B4ABC6',

  primary: '#FF6B8B',
  primaryPressed: '#FF4F76',
  onPrimary: '#1A0B14',
  primarySoft: '#2E1726',

  accent: '#FF4D6D',
  onAccent: '#1A0B14',

  gradientStart: '#D63B1F',
  gradientMiddle: '#E0245E',
  gradientEnd: '#8B2CF5',
  onGradient: '#FFFFFF',

  glass: 'rgba(255, 255, 255, 0.2)',
  glassBorder: 'rgba(255, 255, 255, 0.45)',
  photoButton: 'rgba(14, 8, 22, 0.42)',

  success: '#5BD69A',
  successSoft: '#13291F',
  error: '#FF8A80',
  errorSoft: '#3A1517',

  skeleton: '#1C1827',
  skeletonHighlight: '#29233A',
  overlay: 'rgba(6, 4, 12, 0.7)',
  scrim: 'rgba(10, 6, 18, 0.55)',
  scrimStrong: 'rgba(10, 6, 18, 0.74)',
  onScrim: '#FFFFFF',

  inverseSurface: '#F8F5FF',
  onInverseSurface: '#16131F',
  inversePrimary: '#C2185B',
};
