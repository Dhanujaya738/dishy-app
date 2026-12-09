import React from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { Icon, type IconName } from '@/components/Icon';
import { radius, spacing, useThemedStyles, type ColorTokens } from '@/theme';

export type EmptyStateProps = {
  icon: IconName;
  title: string;
  message: string;
  /** Every empty or error screen offers a next step, never a dead end. */
  actionLabel?: string;
  actionIcon?: IconName;
  onAction?: () => void;
  testID?: string;
};

/** Centred icon, title, short explanation and one clear button. */
export function EmptyState({
  icon,
  title,
  message,
  actionLabel,
  actionIcon,
  onAction,
  testID,
}: EmptyStateProps) {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.container} testID={testID}>
      <View style={styles.iconCircle}>
        <Icon name={icon} size={30} color="primary" />
      </View>
      <AppText variant="heading" align="center" accessibilityRole="header">
        {title}
      </AppText>
      <AppText color="textMuted" align="center" style={styles.message}>
        {message}
      </AppText>
      {actionLabel && onAction ? (
        <View style={styles.action}>
          <Button title={actionLabel} icon={actionIcon} variant="secondary" onPress={onAction} />
        </View>
      ) : null}
    </View>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.sm,
      paddingHorizontal: spacing.xl,
      paddingVertical: spacing.xxl,
    },
    iconCircle: {
      width: 72,
      height: 72,
      borderRadius: radius.pill,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.primarySoft,
      marginBottom: spacing.sm,
    },
    message: { maxWidth: 320 },
    action: { marginTop: spacing.md },
  });
