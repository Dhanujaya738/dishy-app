/**
 * Layout rules shared by every screen.
 */
export const layout = {
  /** Minimum touch target: 48 dp on Android (44 pt on iOS is smaller, so 48 covers both). */
  minTouchTarget: 48,
  /** Horizontal padding between screen edge and content. */
  screenGutter: 16,
  /** Upper limit for the user's font-size setting so layouts never break. */
  maxFontScale: 1.3,
  /** Screen width from which we treat the device as a tablet (more grid columns). */
  tabletMinWidth: 600,
  /** Height of the bottom tab bar without the phone's own inset (React Navigation's default). */
  tabBarHeight: 49,
} as const;
