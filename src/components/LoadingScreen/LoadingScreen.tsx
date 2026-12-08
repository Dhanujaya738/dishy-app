import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { spacing, useTheme, useThemedStyles, type ColorTokens } from '@/theme';

type LoadingScreenProps = {
  label?: string;
};

/** Full-screen loading state, e.g. while the saved session is checked on start. */
export function LoadingScreen({ label = 'Getting things ready…' }: LoadingScreenProps) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.root} accessibilityRole="progressbar" accessibilityLabel={label}>
      <AppText variant="display" color="primary">
        Dishy
      </AppText>
      <ActivityIndicator size="large" color={colors.primary} />
      <AppText color="textMuted">{label}</AppText>
    </View>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    root: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.lg,
      backgroundColor: colors.background,
    },
  });
