import React, { type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { radius, useThemedStyles, type ColorTokens, type Flavour } from '@/theme';

import { GradientFill } from './GradientFill';

type GradientRingProps = {
  children: ReactNode;
  /** Ring thickness. */
  thickness?: number;
  /** Space between the ring and the content, in the background colour. */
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
  const styles = useThemedStyles(createStyles);

  return (
    <View style={[styles.ring, { padding: thickness, borderRadius: cornerRadius }]}>
      {active ? <GradientFill flavour={flavour} /> : null}
      <View
        style={[styles.gap, { padding: gap, borderRadius: Math.max(cornerRadius - thickness, 0) }]}
      >
        {children}
      </View>
    </View>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    ring: { overflow: 'hidden' },
    gap: { overflow: 'hidden', backgroundColor: colors.background },
  });
