import React from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { AppText } from '@/components/AppText';
import { radius, spacing, useThemedStyles, type ColorTokens } from '@/theme';

type ChipProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
  testID?: string;
};

/**
 * A filter pill. The selected one is filled with the brand colour, so it's
 * obvious which filter is on (not just a thin outline).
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
      <AppText variant="label" color={selected ? 'onPrimary' : 'text'}>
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
    selected: { backgroundColor: colors.primary, borderColor: colors.primary },
    unselected: { backgroundColor: colors.surface, borderColor: colors.border },
    pressed: { opacity: 0.75 },
  });
