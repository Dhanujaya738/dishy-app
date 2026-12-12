import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { GradientFill } from '@/components/GradientFill';
import { Icon, type IconName } from '@/components/Icon';
import { layout, radius, spacing, useThemedStyles, type ColorTokens } from '@/theme';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

export type ButtonProps = {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  /** Feather icon shown before the title. */
  icon?: IconName;
  /** Shows a spinner, blocks presses and tells screen readers the button is busy. */
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  /** Screen reader text when the title alone is too short, e.g. "Share Teriyaki Chicken". */
  accessibilityLabel?: string;
  accessibilityHint?: string;
  testID?: string;
};

const contentColor: Record<ButtonVariant, keyof ColorTokens> = {
  primary: 'onGradient',
  secondary: 'primary',
  ghost: 'primary',
};

/**
 * The one button used across the app. One component, three looks:
 * a new look is one more variant, not one more file (Session 2).
 * The primary button is filled with the gold brand gradient.
 */
export function Button({
  title,
  onPress,
  variant = 'primary',
  icon,
  loading = false,
  disabled = false,
  fullWidth = false,
  accessibilityLabel,
  accessibilityHint,
  testID,
}: ButtonProps) {
  const styles = useThemedStyles(createStyles);
  const isInactive = disabled || loading;
  const textColor = contentColor[variant];

  return (
    <Pressable
      onPress={onPress}
      disabled={isInactive}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: isInactive, busy: loading }}
      testID={testID}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        pressed && styles[`${variant}Pressed`],
        fullWidth && styles.fullWidth,
        disabled && styles.disabled,
      ]}
    >
      {variant === 'primary' ? <GradientFill /> : null}
      {loading ? (
        <ActivityIndicator size={26} color={styles.spinner.color} />
      ) : (
        <View style={styles.content}>
          {icon ? <Icon name={icon} size={18} color={textColor} /> : null}
          <AppText variant="button" color={textColor} numberOfLines={1}>
            {title}
          </AppText>
        </View>
      )}
    </Pressable>
  );
}

const createStyles = (colors: ColorTokens) => {
  const styles = StyleSheet.create({
    base: {
      minHeight: layout.minTouchTarget,
      paddingHorizontal: spacing.xl,
      borderRadius: radius.pill,
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'flex-start',
    },
    fullWidth: { alignSelf: 'stretch' },
    content: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    // overflow hidden clips the gradient to the pill shape.
    primary: { backgroundColor: colors.gradientStart, overflow: 'hidden' },
    primaryPressed: { opacity: 0.85 },
    secondary: {
      backgroundColor: colors.surface,
      borderWidth: 1.5,
      borderColor: colors.primary,
    },
    secondaryPressed: { backgroundColor: colors.primarySoft },
    ghost: { backgroundColor: 'transparent' },
    ghostPressed: { backgroundColor: colors.primarySoft },
    disabled: { opacity: 0.45 },
    spinner: { color: colors.onGradient },
  });
  return styles;
};
