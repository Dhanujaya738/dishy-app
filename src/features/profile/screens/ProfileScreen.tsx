import React from 'react';
import { Alert, StyleSheet, Switch, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Avatar } from '@/components/Avatar';
import { Screen } from '@/components/Screen';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { radius, shadows, spacing, useTheme, useThemedStyles, type ColorTokens } from '@/theme';

import { SettingRow } from '../components/SettingRow';

export function ProfileScreen() {
  const { user, logout } = useAuth();
  const { colors, isDark, toggleTheme } = useTheme();
  const styles = useThemedStyles(createStyles);

  // Logging out is easy to hit by accident, so ask first.
  const confirmLogout = () => {
    Alert.alert('Log out of Dishy?', 'You can sign back in any time.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: logout },
    ]);
  };

  if (!user) {
    return null;
  }

  const fullName = `${user.firstName} ${user.lastName}`;

  return (
    <Screen scrollable contentStyle={styles.content}>
      <AppText variant="title" accessibilityRole="header">
        Profile
      </AppText>

      <View style={styles.identity}>
        <Avatar name={fullName} imageUrl={user.image} size={88} />
        <View style={styles.names}>
          <AppText variant="heading" align="center">
            {fullName}
          </AppText>
          <AppText color="textMuted" align="center">
            @{user.username}
          </AppText>
          <AppText variant="caption" color="textMuted" align="center">
            {user.email}
          </AppText>
        </View>
      </View>

      <View style={styles.card}>
        <SettingRow
          icon="moon"
          label="Dark mode"
          trailing={
            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              accessibilityLabel="Dark mode"
              trackColor={{ false: colors.border, true: colors.primary }}
              // Set explicitly: Android's default knob uses the system accent colour.
              thumbColor={isDark ? colors.text : colors.surface}
              testID="profile-dark-mode"
            />
          }
        />
      </View>

      <View style={styles.card}>
        <SettingRow
          icon="log-out"
          label="Log out"
          danger
          onPress={confirmLogout}
          accessibilityHint="Asks you to confirm before signing out"
          testID="profile-logout"
        />
      </View>
    </Screen>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    content: { gap: spacing.xl },
    identity: { alignItems: 'center', gap: spacing.md },
    names: { gap: spacing.xxs },
    card: {
      borderRadius: radius.lg,
      overflow: 'hidden',
      backgroundColor: colors.surface,
      ...shadows.card,
    },
  });
