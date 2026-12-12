import React from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, View, type ViewStyle } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { FocusAwareStatusBar } from '@/components/FocusAwareStatusBar';
import { layout, spacing, useTheme, useThemedStyles, type ColorTokens } from '@/theme';

type ScreenProps = {
  children: React.ReactNode;
  /** Wrap content in a ScrollView. Use for forms and detail pages, not long lists (use FlatList). */
  scrollable?: boolean;
  /** Add the standard side gutter and vertical padding. */
  padded?: boolean;
  /** Which edges keep clear of notches and the home indicator. Tabs usually skip 'bottom'. */
  edges?: Edge[];
  contentStyle?: ViewStyle;
  /**
   * Push content up when the keyboard opens. Needed for forms: the app is
   * edge-to-edge, so Android no longer resizes the window by itself.
   */
  keyboardAvoiding?: boolean;
  /** Decoration drawn behind everything, from the very top edge (e.g. <Aurora />). */
  backdrop?: React.ReactNode;
  /** Force light status bar icons, for screens that start with a photo at the top. */
  lightStatusBar?: boolean;
  testID?: string;
};

/**
 * Base wrapper for every screen: theme background, safe areas and a status
 * bar that matches light/dark mode.
 */
export function Screen({
  children,
  scrollable = false,
  padded = true,
  edges = ['top', 'left', 'right'],
  contentStyle,
  keyboardAvoiding = false,
  backdrop,
  lightStatusBar = false,
  testID,
}: ScreenProps) {
  const { isDark } = useTheme();
  const styles = useThemedStyles(createStyles);
  const inner = [padded && styles.padded, contentStyle];

  const body = scrollable ? (
    <ScrollView
      contentContainerStyle={[styles.scrollContent, inner]}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="interactive"
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.fill, inner]}>{children}</View>
  );

  return (
    <SafeAreaView edges={edges} style={styles.root} testID={testID}>
      {/* Apps are edge-to-edge, so the screen background shows behind the status bar. */}
      <FocusAwareStatusBar barStyle={isDark || lightStatusBar ? 'light-content' : 'dark-content'} />
      {backdrop}
      {keyboardAvoiding ? (
        <KeyboardAvoidingView behavior="padding" style={styles.fill}>
          {body}
        </KeyboardAvoidingView>
      ) : (
        body
      )}
    </SafeAreaView>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.background },
    fill: { flex: 1 },
    scrollContent: { flexGrow: 1 },
    padded: { paddingHorizontal: layout.screenGutter, paddingVertical: spacing.lg },
  });
