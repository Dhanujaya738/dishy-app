import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Icon, type IconName } from '@/components/Icon';
import { layout, spacing, useThemedStyles, type ColorTokens } from '@/theme';

type SettingRowProps = {
  icon: IconName;
  label: string;
  /** Something on the right, e.g. a Switch. */
  trailing?: React.ReactNode;
  onPress?: () => void;
  /** Red text and icon for actions like Log out. */
  danger?: boolean;
  accessibilityHint?: string;
  testID?: string;
};

/** One row in a settings list: icon, label and an optional control. */
export function SettingRow({
  icon,
  label,
  trailing,
  onPress,
  danger = false,
  accessibilityHint,
  testID,
}: SettingRowProps) {
  const styles = useThemedStyles(createStyles);
  const color: keyof ColorTokens = danger ? 'error' : 'text';

  const content = (
    <>
      <Icon name={icon} size={20} color={color} />
      <AppText variant="bodyStrong" color={color} style={styles.label}>
        {label}
      </AppText>
      {trailing}
    </>
  );

  if (!onPress) {
    return <View style={styles.row}>{content}</View>;
  }

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityHint={accessibilityHint}
      testID={testID}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      {content}
    </Pressable>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    row: {
      minHeight: layout.minTouchTarget + spacing.sm,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      paddingHorizontal: spacing.lg,
    },
    label: { flex: 1 },
    pressed: { backgroundColor: colors.surfaceMuted },
  });
