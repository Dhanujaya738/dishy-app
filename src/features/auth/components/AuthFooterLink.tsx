import React from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { AppText } from '@/components/AppText';
import { layout, spacing } from '@/theme';

type AuthFooterLinkProps = {
  prompt: string;
  linkText: string;
  onPress: () => void;
  testID?: string;
};

/** "New to Dishy? Create an account". The whole line is one 48dp tap target. */
export function AuthFooterLink({ prompt, linkText, onPress, testID }: AuthFooterLinkProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="link"
      accessibilityLabel={`${prompt} ${linkText}`}
      hitSlop={4}
      testID={testID}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <AppText color="textMuted">
        {prompt}{' '}
        <AppText variant="bodyStrong" color="primary">
          {linkText}
        </AppText>
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: layout.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },
  pressed: { opacity: 0.6 },
});
