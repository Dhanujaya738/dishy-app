export const radius = {
  sm: 8,
  md: 12,
  lg: 20,
  xl: 28,
  /** Fully rounded ends: chips, pills, round buttons. */
  pill: 999,
} as const;

export type RadiusToken = keyof typeof radius;
