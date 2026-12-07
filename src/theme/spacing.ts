/**
 * Spacing scale on a 4-point grid. Use these for padding, margin and gaps
 * instead of magic numbers, so the layout rhythm stays the same everywhere.
 */
export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

export type SpacingToken = keyof typeof spacing;
