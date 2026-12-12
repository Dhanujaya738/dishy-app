import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { GradientFill } from '@/components/GradientFill';
import { Icon, type IconName } from '@/components/Icon';
import {
  layout,
  radius,
  spacing,
  useFlavour,
  useThemedStyles,
  type ColorTokens,
  type Flavour,
} from '@/theme';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

export type ButtonProps = {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  /**
   * A food flavour instead of the brand colour: the gradient of a primary
   * button, or the outline and text of a secondary one.
   */
  flavour?: Flavour;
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
 * The primary button is filled with the sunset brand gradient, or a food
 * flavour gradient when `flavour` is set.
 */
export function Button({
  title,
  onPress,
  variant = 'primary',
  flavour,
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
  // Only secondary buttons take the flavour's text colour; on a gradient the
  // text stays white.
  const textFlavour = variant === 'secondary' ? flavour : undefined;
  const tint = useFlavour(flavour ?? 'berry');
  const flavourOutline =
    flavour && variant === 'secondary' ? { borderColor: tint.text } : undefined;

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
        flavourOutline,
        pressed && styles[`${variant}Pressed`],
        pressed && flavourOutline && { backgroundColor: tint.soft },
        fullWidth && styles.fullWidth,
        disabled && styles.disabled,
      ]}
    >
      {variant === 'primary' ? <GradientFill flavour={flavour} /> : null}
      {loading ? (
        <ActivityIndicator size={26} color={styles.spinner.color} />
      ) : (
        <View style={styles.content}>
          {icon ? <Icon name={icon} size={18} color={textColor} flavour={textFlavour} /> : null}
          <AppText variant="button" color={textColor} flavour={textFlavour} numberOfLines={1}>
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
