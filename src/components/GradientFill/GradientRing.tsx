import React, { type ReactNode } from 'react';
import { View } from 'react-native';

import { radius, type Flavour } from '@/theme';

import { GradientStroke } from './GradientStroke';

type GradientRingProps = {
  children: ReactNode;
  /** Ring thickness. */
  thickness?: number;
  /** Space between the ring and the content. */
  gap?: number;
  /** Corner radius of the ring. Round by default. */
  cornerRadius?: number;
  /** Draws the ring only when true, so the size stays the same either way. */
  active?: boolean;
  /** A food flavour gradient instead of the sunset one. */
  flavour?: Flavour;
};

/** A thin gradient ring around its content (avatars, selected tiles). */
export function GradientRing({
  children,
  thickness = 2.5,
  gap = 2.5,
  cornerRadius = radius.pill,
  active = true,
  flavour,
}: GradientRingProps) {
  return (
    <View style={{ padding: thickness + gap, borderRadius: cornerRadius }}>
      {children}
      {active ? (
        <GradientStroke thickness={thickness} cornerRadius={cornerRadius} flavour={flavour} />
      ) : null}
    </View>
  );
}
