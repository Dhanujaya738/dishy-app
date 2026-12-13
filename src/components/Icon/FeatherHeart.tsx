import React from 'react';
import Svg, { Path } from 'react-native-svg';

/** Feather's "heart" outline, exactly as in the Feather icon set (24 x 24 grid). */
const FEATHER_HEART =
  'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z';

type FeatherHeartProps = {
  size: number;
  color: string;
  /** Filled for a saved recipe. The Feather font only has the outline. */
  filled: boolean;
};

/**
 * The Feather heart drawn with SVG, so it can also be shown filled. Keeps
 * every icon in the app from the one Feather set, including the saved heart.
 */
export function FeatherHeart({ size, color, filled }: FeatherHeartProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" accessible={false}>
      <Path
        d={FEATHER_HEART}
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill={filled ? color : 'none'}
      />
    </Svg>
  );
}
