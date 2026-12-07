import React from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { IconButton } from '@/components/IconButton';
import { Screen } from '@/components/Screen';
import {
  radius,
  shadows,
  spacing,
  textVariants,
  useTheme,
  useThemedStyles,
  type ColorTokens,
  type TextVariant,
} from '@/theme';

const swatches: Array<keyof ColorTokens> = [
  'background',
  'surface',
  'surfaceMuted',
  'primary',
  'primarySoft',
  'accent',
  'text',
  'textMuted',
  'success',
  'error',
];

/**
 * Temporary screen to check the theme and shared components on a real device.
 * Replaced by the navigator on Day 2.
 */
export function StyleGuideScreen() {
  const { mode, toggleTheme, colors } = useTheme();
  const styles = useThemedStyles(createStyles);

  return (
    <Screen scrollable>
      <View style={styles.header}>
        <View style={styles.headerText}>
          <AppText variant="display">Dishy</AppText>
          <AppText color="textMuted">Find it. Cook it. Share it.</AppText>
        </View>
        <IconButton
          icon={mode === 'dark' ? 'sun' : 'moon'}
          accessibilityLabel={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          onPress={toggleTheme}
          variant="filled"
        />
      </View>

      <AppText variant="heading" style={styles.section}>
        Typography
      </AppText>
      {(Object.keys(textVariants) as TextVariant[]).map(variant => (
        <AppText key={variant} variant={variant}>
          {variant} · Teriyaki Chicken
        </AppText>
      ))}

      <AppText variant="heading" style={styles.section}>
        Colours ({mode})
      </AppText>
      <View style={styles.swatchGrid}>
        {swatches.map(token => (
          <View key={token} style={styles.swatchItem}>
            <View style={[styles.swatch, { backgroundColor: colors[token] }]} />
            <AppText variant="caption" color="textMuted">
              {token}
            </AppText>
          </View>
        ))}
      </View>

      <AppText variant="heading" style={styles.section}>
        Buttons
      </AppText>
      <View style={styles.stack}>
        <Button title="Save recipe" icon="heart" onPress={() => {}} fullWidth />
        <Button
          title="Share link"
          icon="share-2"
          variant="secondary"
          onPress={() => {}}
          fullWidth
        />
        <Button title="Browse recipes" variant="ghost" onPress={() => {}} />
        <Button title="Signing in" loading onPress={() => {}} fullWidth />
        <Button title="Disabled" disabled onPress={() => {}} fullWidth />
      </View>

      <AppText variant="heading" style={styles.section}>
        Icon buttons
      </AppText>
      <View style={styles.row}>
        <IconButton icon="arrow-left" accessibilityLabel="Go back" onPress={() => {}} />
        <IconButton icon="heart" accessibilityLabel="Save" variant="filled" onPress={() => {}} />
        <View style={styles.photo}>
          <IconButton
            icon="share-2"
            accessibilityLabel="Share"
            variant="scrim"
            onPress={() => {}}
          />
        </View>
      </View>
    </Screen>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    headerText: { flex: 1 },
    section: { marginTop: spacing.xl, marginBottom: spacing.sm },
    swatchGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
    swatchItem: { width: 76, alignItems: 'center', gap: spacing.xs },
    swatch: {
      width: 56,
      height: 56,
      borderRadius: radius.md,
      borderWidth: 1,
      borderColor: colors.border,
      ...shadows.card,
    },
    stack: { gap: spacing.md },
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    photo: {
      width: 96,
      height: 64,
      borderRadius: radius.md,
      backgroundColor: colors.accent,
      alignItems: 'flex-end',
      justifyContent: 'flex-start',
      padding: spacing.xs,
    },
  });
