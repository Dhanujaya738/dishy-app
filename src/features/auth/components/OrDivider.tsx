import React from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { spacing, useThemedStyles, type ColorTokens } from '@/theme';

/** Thin line with "or" in the middle, between the two sign-in options. */
export function OrDivider() {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.row} importantForAccessibility="no-hide-descendants" accessible={false}>
      <View style={styles.line} />
      <AppText variant="caption" color="textMuted">
        or
      </AppText>
      <View style={styles.line} />
    </View>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    line: { flex: 1, height: StyleSheet.hairlineWidth, backgroundColor: colors.border },
  });
