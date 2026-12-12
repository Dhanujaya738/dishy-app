import React from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { AppText } from '@/components/AppText';
import { GradientFill } from '@/components/GradientFill';
import { radius, spacing, useThemedStyles, type ColorTokens } from '@/theme';

type ChipProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
  testID?: string;
};

/**
 * A filter pill. The selected one is filled with the gold brand gradient, so
 * it's obvious which filter is on (not just a thin outline).
 */
export function Chip({ label, selected, onPress, testID }: ChipProps) {
  const styles = useThemedStyles(createStyles);

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      // 40 dp tall + 4 dp above and below = a 48 dp touch target.
      hitSlop={{ top: 4, bottom: 4 }}
      testID={testID}
      style={({ pressed }) => [
        styles.chip,
        selected ? styles.selected : styles.unselected,
        pressed && styles.pressed,
      ]}
    >
      {selected ? <GradientFill /> : null}
      <AppText variant="label" color={selected ? 'onGradient' : 'text'}>
        {label}
      </AppText>
    </Pressable>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    chip: {
      minHeight: 40,
      justifyContent: 'center',
      paddingHorizontal: spacing.lg,
      borderRadius: radius.pill,
      borderWidth: 1,
    },
    // overflow hidden clips the gradient to the pill shape.
    selected: {
      backgroundColor: colors.gradientStart,
      borderColor: colors.gradientStart,
      overflow: 'hidden',
    },
    unselected: { backgroundColor: colors.surface, borderColor: colors.border },
    pressed: { opacity: 0.75 },
  });
