import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Icon, type IconName } from '@/components/Icon';
import { GradientFill } from '@/components/GradientFill';
import { layout, radius, spacing, useThemedStyles, type ColorTokens, type Flavour } from '@/theme';

type SettingRowProps = {
  icon: IconName;
  /** Draws the icon white on a small tile in this food colour. */
  flavour?: Flavour;
  label: string;
  /** Something on the right, e.g. a Switch. */
  trailing?: React.ReactNode;
  onPress?: () => void;
  /** Red text and icon for actions like Log out. */
  danger?: boolean;
  accessibilityHint?: string;
  testID?: string;
};

/** One row in a settings list: icon (plain or on a coloured tile), label and an optional control. */
export function SettingRow({
  icon,
  flavour,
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
      {flavour ? (
        <View style={styles.iconTile}>
          <GradientFill flavour={flavour} />
          <Icon name={icon} size={17} color="onGradient" />
        </View>
      ) : (
        <Icon name={icon} size={20} color={color} />
      )}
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
    iconTile: {
      width: 32,
      height: 32,
      borderRadius: radius.sm + 2,
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
    },
    label: { flex: 1 },
    pressed: { backgroundColor: colors.surfaceMuted },
  });
