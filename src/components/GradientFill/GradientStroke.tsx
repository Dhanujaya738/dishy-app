import React, { useId, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

import type { Flavour } from '@/theme';

import { useGradientStops } from './GradientFill';

type GradientStrokeProps = {
  /** Line width. */
  thickness: number;
  /** Corner radius of the parent's outer edge. Use a huge number for a circle. */
  cornerRadius: number;
  /** A food flavour gradient instead of the sunset one. */
  flavour?: Flavour;
};

/**
 * A gradient outline drawn exactly on the inside edge of its parent, as one
 * SVG stroke. Put it last inside a rounded View.
 *
 * Why not a gradient behind a slightly smaller clipped child? On Android two
 * nested rounded clips don't line up: the ring came out thicker in the
 * corners than on the sides, with jagged edges. A real stroke is the same
 * width all the way round and anti-aliased.
 */
export function GradientStroke({ thickness, cornerRadius, flavour }: GradientStrokeProps) {
  const id = `stroke-${useId().replace(/:/g, '')}`;
  const stops = useGradientStops(flavour);
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);

  const inset = thickness / 2;
  return (
    <View
      style={StyleSheet.absoluteFill}
      pointerEvents="none"
      accessible={false}
      onLayout={event => {
        const { width, height } = event.nativeEvent.layout;
        setSize({ width, height });
      }}
    >
      {size ? (
        // The canvas stretches to the exact (fractional) size of the parent; sizing it
        // from the measured numbers rounded it down, leaving a 2 px sliver of the photo
        // outside the frame on the right edge.
        <Svg
          style={StyleSheet.absoluteFill}
          viewBox={`0 0 ${size.width} ${size.height}`}
          preserveAspectRatio="none"
        >
          <Defs>
            <LinearGradient id={id} x1="0" y1="0" x2="1" y2="1">
              {stops.map(([offset, color]) => (
                <Stop key={offset} offset={offset} stopColor={color} />
              ))}
            </LinearGradient>
          </Defs>
          <Rect
            x={inset}
            y={inset}
            width={Math.max(size.width - thickness, 0)}
            height={Math.max(size.height - thickness, 0)}
            rx={Math.max(Math.min(cornerRadius, size.width / 2, size.height / 2) - inset, 0)}
            fill="none"
            stroke={`url(#${id})`}
            strokeWidth={thickness}
          />
        </Svg>
      ) : null}
    </View>
  );
}
