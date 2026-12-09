import React from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { radius, spacing, useThemedStyles, type ColorTokens } from '@/theme';

type StepItemProps = {
  number: number;
  text: string;
};

/** A numbered step: big number in a circle, then a short paragraph. */
export function StepItem({ number, text }: StepItemProps) {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.row} accessible accessibilityLabel={`Step ${number}. ${text}`}>
      <View style={styles.number}>
        <AppText variant="label" color="primary">
          {number}
        </AppText>
      </View>
      <AppText style={styles.text}>{text}</AppText>
    </View>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    row: { flexDirection: 'row', gap: spacing.md },
    number: {
      width: 32,
      height: 32,
      borderRadius: radius.pill,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.primarySoft,
    },
    text: { flex: 1, lineHeight: 24, paddingTop: spacing.xs },
  });
