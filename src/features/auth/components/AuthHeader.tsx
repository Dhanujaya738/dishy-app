import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { spacing } from '@/theme';

// The same bowl as the app icon, so the first screen matches the home screen icon.
const LOGO = require('@/assets/images/logo.png');
const LOGO_SIZE = 44;

type AuthHeaderProps = {
  title: string;
  subtitle: string;
};

/** Brand mark plus the screen title, shared by Sign in and Sign up. */
export function AuthHeader({ title, subtitle }: AuthHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.brand} accessible accessibilityRole="header" accessibilityLabel="Dishy">
        <Image source={LOGO} style={styles.logo} accessible={false} />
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

const styles = StyleSheet.create({
  container: { gap: spacing.xl },
  brand: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  logo: { width: LOGO_SIZE, height: LOGO_SIZE },
  text: { gap: spacing.xs },
});
