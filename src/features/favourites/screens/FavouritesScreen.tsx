import React from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Icon } from '@/components/Icon';
import { Screen } from '@/components/Screen';
import { radius, spacing, useThemedStyles, type ColorTokens } from '@/theme';

/** Favourites tab. Shows the empty state until saving recipes is built. */
export function FavouritesScreen() {
  const styles = useThemedStyles(createStyles);

  return (
    <Screen>
      <AppText variant="title" accessibilityRole="header">
        Favourites
      </AppText>
      <View style={styles.empty}>
        <View style={styles.iconCircle}>
          <Icon name="heart" size={32} color="primary" />
        </View>
        <AppText variant="heading" align="center">
          No favourites yet
        </AppText>
        <AppText color="textMuted" align="center">
          Tap the heart on any recipe to keep it here for later.
        </AppText>
      </View>
    </Screen>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    empty: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.sm,
      paddingHorizontal: spacing.xl,
    },
    iconCircle: {
      width: 80,
      height: 80,
      borderRadius: radius.pill,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.primarySoft,
      marginBottom: spacing.sm,
    },
  });
