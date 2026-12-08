import React from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Icon } from '@/components/Icon';
import { Screen } from '@/components/Screen';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { radius, shadows, spacing, useThemedStyles, type ColorTokens } from '@/theme';

import { getGreeting } from '../utils/getGreeting';

/** Home tab. The recipe feed from TheMealDB is added on top of this greeting. */
export function HomeScreen() {
  const { user } = useAuth();
  const styles = useThemedStyles(createStyles);

  return (
    <Screen scrollable contentStyle={styles.content}>
      <View style={styles.greeting}>
        <AppText color="textMuted">{getGreeting()},</AppText>
        <AppText variant="display" accessibilityRole="header">
          {user?.firstName ?? 'friend'}
        </AppText>
        <AppText color="textMuted">What are we cooking today?</AppText>
      </View>

      <View style={styles.card}>
        <View style={styles.cardIcon}>
          <Icon name="book-open" size={24} color="primary" />
        </View>
        <AppText variant="heading">Recipes are on the way</AppText>
        <AppText color="textMuted" align="center">
          Hundreds of dishes from around the world will show up here.
        </AppText>
      </View>
    </Screen>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    content: { gap: spacing.xl },
    greeting: { gap: spacing.xxs },
    card: {
      alignItems: 'center',
      gap: spacing.sm,
      padding: spacing.xl,
      borderRadius: radius.lg,
      backgroundColor: colors.surface,
      ...shadows.card,
    },
    cardIcon: {
      width: 56,
      height: 56,
      borderRadius: radius.pill,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.primarySoft,
      marginBottom: spacing.xs,
    },
  });
