import React from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { Icon, type IconName } from '@/components/Icon';
import { layout, radius, useThemedStyles, type ColorTokens } from '@/theme';

export type IconButtonVariant = 'plain' | 'filled' | 'scrim';

export type IconButtonProps = {
  icon: IconName;
  /** Required: an icon has no words, so screen readers need this label. */
  accessibilityLabel: string;
  onPress: () => void;
  variant?: IconButtonVariant;
  size?: number;
  color?: keyof ColorTokens;
  selected?: boolean;
  disabled?: boolean;
  testID?: string;
};

const defaultColor: Record<IconButtonVariant, keyof ColorTokens> = {
  plain: 'text',
  filled: 'primary',
  scrim: 'onScrim',
};

/**
 * Round icon-only button. The tappable area is always at least 48 x 48,
 * even when the icon itself is small (WCAG / Material touch target rule).
 * `scrim` is a dark circle for icons placed on top of photos.
 */
export function IconButton({
  icon,
  accessibilityLabel,
  onPress,
  variant = 'plain',
  size = 22,
  color,
  selected,
  disabled = false,
  testID,
}: IconButtonProps) {
  const styles = useThemedStyles(createStyles);

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled, selected }}
      hitSlop={4}
      testID={testID}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <Icon name={icon} size={size} color={color ?? defaultColor[variant]} />
    </Pressable>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    base: {
      width: layout.minTouchTarget,
      height: layout.minTouchTarget,
      borderRadius: radius.pill,
      alignItems: 'center',
      justifyContent: 'center',
    },
    plain: { backgroundColor: 'transparent' },
    filled: { backgroundColor: colors.primarySoft },
    scrim: {
      backgroundColor: colors.photoButton,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.glassBorder,
    },
    pressed: { opacity: 0.7 },
    disabled: { opacity: 0.45 },
  });
