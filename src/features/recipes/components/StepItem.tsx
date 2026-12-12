import React from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { GradientFill } from '@/components/GradientFill';
import { radius, spacing } from '@/theme';

type StepItemProps = {
  number: number;
  text: string;
};

/**
 * A numbered step: the number in a saffron circle (the colour of "Steps" on
 * the recipe page), then a short paragraph.
 */
export function StepItem({ number, text }: StepItemProps) {
  return (
    <View style={styles.row} accessible accessibilityLabel={`Step ${number}. ${text}`}>
      <View style={styles.number}>
        <GradientFill flavour="saffron" />
        <AppText variant="label" color="onGradient">
          {number}
        </AppText>
      </View>
      <AppText style={styles.text}>{text}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.md },
  number: {
    width: 32,
    height: 32,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  text: { flex: 1, lineHeight: 24, paddingTop: spacing.xs },
});
