import React, { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { AppText } from '@/components/AppText';
import { Icon, type IconName } from '@/components/Icon';
import {
  layout,
  radius,
  spacing,
  textVariants,
  useTheme,
  useThemedStyles,
  type ColorTokens,
} from '@/theme';

export type TextFieldProps = Omit<TextInputProps, 'style' | 'secureTextEntry'> & {
  label: string;
  /**
   * Show the label inside the empty field instead of above it. Only for short,
   * obvious forms (sign in): screen readers still hear the label, and the icon
   * keeps the field recognisable while typing.
   */
  hideLabel?: boolean;
  /** Shown under the field in red, and read out by screen readers. */
  error?: string;
  /** Helper text under the field when there is no error. */
  hint?: string;
  icon?: IconName;
  /** Password field with a show/hide eye button. */
  secure?: boolean;
  ref?: React.ComponentProps<typeof TextInput>['ref'];
};

/**
 * Labelled text input with error and hint text. The label sits above the
 * field (never only a placeholder), so it stays visible while typing.
 */
export function TextField({
  label,
  hideLabel = false,
  placeholder,
  error,
  hint,
  icon,
  secure = false,
  ref,
  onFocus,
  onBlur,
  editable = true,
  ...inputProps
}: TextFieldProps) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(secure);

  const borderStyle = error ? styles.borderError : focused ? styles.borderFocused : undefined;

  return (
    <View style={styles.container}>
      {hideLabel ? null : (
        <AppText variant="label" style={styles.label}>
          {label}
        </AppText>
      )}

      <View style={[styles.field, borderStyle, !editable && styles.fieldDisabled]}>
        {icon ? <Icon name={icon} size={20} color={error ? 'error' : 'textMuted'} /> : null}
        <TextInput
          ref={ref}
          {...inputProps}
          editable={editable}
          placeholder={hideLabel ? placeholder ?? label : placeholder}
          secureTextEntry={hidden}
          accessibilityLabel={label}
          accessibilityHint={error ?? hint}
          placeholderTextColor={colors.textMuted}
          selectionColor={colors.primary}
          cursorColor={colors.primary}
          maxFontSizeMultiplier={layout.maxFontScale}
          onFocus={event => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={event => {
            setFocused(false);
            onBlur?.(event);
          }}
          style={styles.input}
        />
        {secure ? (
          <Pressable
            onPress={() => setHidden(value => !value)}
            accessibilityRole="button"
            accessibilityLabel={hidden ? 'Show password' : 'Hide password'}
            hitSlop={8}
            style={styles.eye}
          >
            <Icon name={hidden ? 'eye' : 'eye-off'} size={20} color="textMuted" />
          </Pressable>
        ) : null}
      </View>

      {error ? (
        <View style={styles.messageRow} accessibilityLiveRegion="polite" accessibilityRole="alert">
          <Icon name="alert-circle" size={14} color="error" />
          <AppText variant="caption" color="error" style={styles.messageText}>
            {error}
          </AppText>
        </View>
      ) : hint ? (
        <AppText variant="caption" color="textMuted" style={styles.hint}>
          {hint}
        </AppText>
      ) : null}
    </View>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    container: { gap: spacing.xs },
    label: { marginLeft: spacing.xxs },
    field: {
      minHeight: 52,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      paddingHorizontal: spacing.md,
      borderRadius: radius.md,
      borderWidth: 1.5,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    borderFocused: { borderColor: colors.primary },
    borderError: { borderColor: colors.error },
    fieldDisabled: { opacity: 0.6 },
    input: {
      ...textVariants.body,
      flex: 1,
      color: colors.text,
      paddingVertical: spacing.md,
    },
    eye: {
      width: layout.minTouchTarget,
      height: layout.minTouchTarget,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: -spacing.md,
    },
    messageRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      marginLeft: spacing.xxs,
    },
    messageText: { flex: 1 },
    hint: { marginLeft: spacing.xxs },
  });
