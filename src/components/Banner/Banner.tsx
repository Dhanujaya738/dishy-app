import React from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Icon, type IconName } from '@/components/Icon';
import { IconButton } from '@/components/IconButton';
import { radius, spacing, useThemedStyles, type ColorTokens } from '@/theme';

export type BannerTone = 'success' | 'error' | 'info';

type BannerProps = {
  tone: BannerTone;
  message: string;
  onDismiss?: () => void;
  testID?: string;
};

const toneIcon: Record<BannerTone, IconName> = {
  success: 'check-circle',
  error: 'alert-circle',
  info: 'info',
};

const toneIconColor: Record<BannerTone, keyof ColorTokens> = {
  success: 'success',
  error: 'error',
  info: 'primary',
};

/**
 * Inline message at the top of a form. Colour is never the only signal:
 * every tone also has its own icon. Screen readers announce it when it appears.
 */
export function Banner({ tone, message, onDismiss, testID }: BannerProps) {
  const styles = useThemedStyles(createStyles);

  return (
    <View
      style={[styles.container, styles[tone]]}
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      testID={testID}
    >
      <Icon name={toneIcon[tone]} size={20} color={toneIconColor[tone]} />
      <AppText variant="label" style={styles.message}>
        {message}
      </AppText>
      {onDismiss ? (
        <IconButton icon="x" size={18} accessibilityLabel="Dismiss message" onPress={onDismiss} />
      ) : null}
    </View>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      paddingLeft: spacing.lg,
      paddingRight: spacing.xs,
      paddingVertical: spacing.sm,
      minHeight: 52,
      borderRadius: radius.md,
    },
    success: { backgroundColor: colors.successSoft },
    error: { backgroundColor: colors.errorSoft },
    info: { backgroundColor: colors.primarySoft },
    message: { flex: 1, paddingVertical: spacing.xs },
  });
