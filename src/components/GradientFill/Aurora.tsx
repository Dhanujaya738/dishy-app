import React, { useId } from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Defs, Ellipse, RadialGradient, Stop } from 'react-native-svg';

import { useTheme } from '@/theme';

type AuroraProps = {
  /** How far down the glow reaches. */
  height: number;
};

/**
 * Soft "sunset sky" glow behind the top of a screen: three blurred blobs in
 * the brand colours (raspberry, violet, ember) that fade out to the plain
 * background. It sits behind the content and ignores touches.
 */
export function Aurora({ height }: AuroraProps) {
  const { colors, isDark } = useTheme();
  const id = `aurora-${useId().replace(/:/g, '')}`;
  // Stronger at night, where the dark background swallows colour.
  const strength = isDark ? 0.42 : 0.24;

  const blobs = [
    { key: 'a', color: colors.gradientMiddle, cx: '12%', cy: '8%', rx: '75%', ry: '55%' },
    { key: 'b', color: colors.gradientEnd, cx: '95%', cy: '2%', rx: '70%', ry: '50%' },
    { key: 'c', color: colors.gradientStart, cx: '70%', cy: '55%', rx: '55%', ry: '35%' },
  ];

  return (
    <Svg
      style={[styles.glow, { height }]}
      pointerEvents="none"
      accessible={false}
      importantForAccessibility="no-hide-descendants"
    >
      <Defs>
        {blobs.map(blob => (
          <RadialGradient key={blob.key} id={`${id}-${blob.key}`} cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={blob.color} stopOpacity={strength} />
            <Stop offset="0.6" stopColor={blob.color} stopOpacity={strength * 0.35} />
            <Stop offset="1" stopColor={blob.color} stopOpacity={0} />
          </RadialGradient>
        ))}
      </Defs>
      {blobs.map(blob => (
        <Ellipse
          key={blob.key}
          cx={blob.cx}
          cy={blob.cy}
          rx={blob.rx}
          ry={blob.ry}
          fill={`url(#${id}-${blob.key})`}
        />
      ))}
    </Svg>
  );
}

const styles = StyleSheet.create({
  glow: { position: 'absolute', top: 0, left: 0, right: 0 },
});
