import { Platform, type ViewStyle } from 'react-native';

/**
 * Elevation styles. iOS uses shadow* props, Android uses `elevation`,
 * so one token gives the same look on both platforms.
 */
const makeShadow = (elevation: number, opacity: number, blur: number, offsetY: number): ViewStyle =>
  Platform.select<ViewStyle>({
    ios: {
      shadowColor: '#2A1B12',
      shadowOpacity: opacity,
      shadowRadius: blur,
      shadowOffset: { width: 0, height: offsetY },
    },
    default: { elevation },
  });

export const shadows = {
  none: {} as ViewStyle,
  card: makeShadow(3, 0.08, 10, 4),
  raised: makeShadow(8, 0.14, 18, 8),
} as const;

export type ShadowToken = keyof typeof shadows;
