import React from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Icon } from '@/components/Icon';
import { radius, spacing, useThemedStyles, type ColorTokens } from '@/theme';

type AuthHeaderProps = {
  title: string;
  subtitle: string;
};

/** Brand mark plus the screen title, shared by Sign in and Sign up. */
export function AuthHeader({ title, subtitle }: AuthHeaderProps) {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.container}>
      <View style={styles.brand} accessible accessibilityRole="header" accessibilityLabel="Dishy">
        <View style={styles.logo}>
          <Icon name="coffee" size={22} color="onPrimary" />
        </View>
        <AppText variant="title" color="primary">
          Dishy
        </AppText>
      </View>
      <View style={styles.text}>
        <AppText variant="display" accessibilityRole="header">
          {title}
        </AppText>
        <AppText color="textMuted">{subtitle}</AppText>
      </View>
    </View>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    container: { gap: spacing.xl },
    brand: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    logo: {
      width: 40,
      height: 40,
      borderRadius: radius.md,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.primary,
    },
    text: { gap: spacing.xs },
  });
