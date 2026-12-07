import React from 'react';
import { ScrollView, StatusBar, StyleSheet, View, type ViewStyle } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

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
  testID,
}: ScreenProps) {
  const { isDark } = useTheme();
  const styles = useThemedStyles(createStyles);
  const inner = [padded && styles.padded, contentStyle];

  return (
    <SafeAreaView edges={edges} style={styles.root} testID={testID}>
      {/* Apps are edge-to-edge, so the screen background shows behind the status bar. */}
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      {scrollable ? (
        <ScrollView
          contentContainerStyle={[styles.scrollContent, inner]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.fill, inner]}>{children}</View>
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
