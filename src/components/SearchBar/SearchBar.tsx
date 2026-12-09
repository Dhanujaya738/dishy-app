import React from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { Icon } from '@/components/Icon';
import { IconButton } from '@/components/IconButton';
import {
  layout,
  radius,
  spacing,
  textVariants,
  useTheme,
  useThemedStyles,
  type ColorTokens,
} from '@/theme';

type SearchBarProps = {
  value: string;
  onChangeText: (text: string) => void;
  /** Runs on the keyboard's search key, not on every letter. */
  onSubmit: (text: string) => void;
  onClear: () => void;
  placeholder?: string;
  testID?: string;
};

/** Search field with a magnifier icon and a clear (×) button once something is typed. */
export function SearchBar({
  value,
  onChangeText,
  onSubmit,
  onClear,
  placeholder = 'Search recipes…',
  testID,
}: SearchBarProps) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.bar}>
      <Icon name="search" size={20} color="textMuted" />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={event => onSubmit(event.nativeEvent.text)}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        selectionColor={colors.primary}
        cursorColor={colors.primary}
        returnKeyType="search"
        autoCapitalize="none"
        autoCorrect={false}
        maxFontSizeMultiplier={layout.maxFontScale}
        accessibilityLabel="Search recipes"
        accessibilityHint="Type a dish name, then press search on the keyboard"
        testID={testID}
        style={styles.input}
      />
      {value.length > 0 ? (
        <IconButton
          icon="x"
          size={18}
          color="textMuted"
          accessibilityLabel="Clear search"
          onPress={onClear}
          testID={testID ? `${testID}-clear` : undefined}
        />
      ) : null}
    </View>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    bar: {
      minHeight: 52,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      paddingLeft: spacing.lg,
      paddingRight: spacing.xxs,
      borderRadius: radius.pill,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    input: {
      ...textVariants.body,
      flex: 1,
      color: colors.text,
      paddingVertical: spacing.md,
    },
  });
