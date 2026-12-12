import React, { useState } from 'react';
import { StyleSheet, Switch, View } from 'react-native';
import { useNavigation, type NavigationProp } from '@react-navigation/native';

import { AppText } from '@/components/AppText';
import { Avatar } from '@/components/Avatar';
import { Aurora, GradientRing } from '@/components/GradientFill';
import { BottomSheet } from '@/components/BottomSheet';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { Screen } from '@/components/Screen';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { FAVOURITES_TEXT } from '@/features/favourites/constants';
import { selectFavouriteCount } from '@/features/favourites/redux/favouritesSelectors';
import type { MainTabParamList } from '@/navigation/types';
import { useAppSelector } from '@/redux/hooks';
import { radius, shadows, spacing, useTheme, useThemedStyles, type ColorTokens } from '@/theme';

import { SettingRow } from '../components/SettingRow';

export function ProfileScreen() {
  const { user, logout } = useAuth();
  const { colors, isDark, toggleTheme } = useTheme();
  const styles = useThemedStyles(createStyles);
  const navigation = useNavigation<NavigationProp<MainTabParamList>>();
  const savedCount = useAppSelector(selectFavouriteCount);

  // Logging out is easy to hit by accident, so ask first, in a sheet that
  // matches the app instead of the phone's plain system dialog.
  const [confirmingLogout, setConfirmingLogout] = useState(false);
  const closeLogout = () => setConfirmingLogout(false);

  if (!user) {
    return null;
  }

  const fullName = `${user.firstName} ${user.lastName}`;

  return (
    <Screen scrollable contentStyle={styles.content} backdrop={<Aurora height={420} />}>
      <AppText variant="title" accessibilityRole="header">
        Profile
      </AppText>

      <View style={styles.identity}>
        <GradientRing thickness={3} gap={4}>
          <Avatar name={fullName} imageUrl={user.image} size={96} />
        </GradientRing>
        <View style={styles.names}>
          <AppText variant="title" align="center">
            {fullName}
          </AppText>
          <AppText variant="label" color="primary" align="center">
            @{user.username}
          </AppText>
          <AppText variant="caption" color="textMuted" align="center">
            {user.email}
          </AppText>
        </View>
      </View>

      <View style={styles.card}>
        <SettingRow
          icon="heart"
          flavour="berry"
          label="Saved recipes"
          onPress={() => navigation.navigate('FavouritesTab', { screen: 'Favourites' })}
          accessibilityHint={`${FAVOURITES_TEXT.count(savedCount)}. Opens your favourites`}
          trailing={
            <View style={styles.trailing}>
              <AppText variant="bodyStrong" color="primary" testID="profile-saved-count">
                {savedCount}
              </AppText>
              <Icon name="chevron-right" size={18} color="textMuted" />
            </View>
          }
          testID="profile-saved"
        />
        <View style={styles.divider} />
        <SettingRow
          icon="moon"
          flavour="plum"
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
          onPress={() => setConfirmingLogout(true)}
          accessibilityHint="Asks you to confirm before signing out"
          testID="profile-logout"
        />
      </View>

      <AppText variant="caption" color="textMuted" align="center" style={styles.footer}>
        Dishy 1.0 · Recipes from TheMealDB · Some photos from Wikimedia Commons
      </AppText>

      <BottomSheet
        visible={confirmingLogout}
        onClose={closeLogout}
        title="Log out of Dishy?"
        testID="logout-sheet"
      >
        <View style={styles.sheet}>
          <AppText color="textMuted">
            You can sign back in any time. Your saved recipes stay on this phone.
          </AppText>
          <Button
            title="Log out"
            icon="log-out"
            onPress={() => {
              closeLogout();
              logout();
            }}
            fullWidth
            testID="logout-confirm"
          />
          <Button
            title="Stay signed in"
            variant="secondary"
            onPress={closeLogout}
            fullWidth
            testID="logout-cancel"
          />
        </View>
      </BottomSheet>
    </Screen>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    content: { gap: spacing.xl },
    identity: { alignItems: 'center', gap: spacing.md },
    trailing: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
    divider: {
      height: StyleSheet.hairlineWidth,
      marginLeft: spacing.xl + spacing.xl,
      backgroundColor: colors.border,
    },
    footer: { marginTop: spacing.sm },
    sheet: { gap: spacing.md },
    names: { gap: spacing.xxs },
    card: {
      borderRadius: radius.lg,
      overflow: 'hidden',
      backgroundColor: colors.surface,
      ...shadows.card,
    },
  });
