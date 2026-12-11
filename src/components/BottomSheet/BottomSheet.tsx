import React from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import Animated, { SlideInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { IconButton } from '@/components/IconButton';
import { layout, radius, shadows, spacing, useThemedStyles, type ColorTokens } from '@/theme';

type BottomSheetProps = {
  visible: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  testID?: string;
};

/**
 * A simple sheet that slides up from the bottom, built on RN's Modal.
 * It closes three ways, so nobody gets stuck: the × button, tapping the
 * dimmed background, and Android's back button.
 */
export function BottomSheet({ visible, onClose, title, children, testID }: BottomSheetProps) {
  const styles = useThemedStyles(createStyles);
  const insets = useSafeAreaInsets();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
      navigationBarTranslucent
    >
      <View style={styles.root}>
        <Pressable
          style={styles.backdrop}
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Close"
          testID={testID ? `${testID}-backdrop` : undefined}
        />
        <Animated.View
          entering={SlideInDown.duration(250)}
          accessibilityViewIsModal
          testID={testID}
          style={[styles.sheet, { paddingBottom: insets.bottom + spacing.lg }]}
        >
          <View style={styles.handle} />
          <View style={styles.header}>
            <AppText variant="heading" accessibilityRole="header" style={styles.title}>
              {title}
            </AppText>
            <IconButton
              icon="x"
              accessibilityLabel="Close"
              onPress={onClose}
              testID={testID ? `${testID}-close` : undefined}
            />
          </View>
          {children}
        </Animated.View>
      </View>
    </Modal>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    root: { flex: 1, justifyContent: 'flex-end' },
    backdrop: { ...StyleSheet.absoluteFill, backgroundColor: colors.overlay },
    sheet: {
      // Stays a comfortable width on tablets instead of stretching edge to edge.
      width: '100%',
      maxWidth: 560,
      alignSelf: 'center',
      paddingHorizontal: layout.screenGutter,
      paddingTop: spacing.sm,
      gap: spacing.md,
      borderTopLeftRadius: radius.xl,
      borderTopRightRadius: radius.xl,
      backgroundColor: colors.surface,
      ...shadows.raised,
    },
    handle: {
      alignSelf: 'center',
      width: 40,
      height: 4,
      borderRadius: radius.pill,
      backgroundColor: colors.border,
    },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    title: { flex: 1 },
  });
