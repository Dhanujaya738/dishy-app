import React from 'react';
import { StyleSheet, View } from 'react-native';
import QRCode from 'react-native-qrcode-svg';

import { AppText } from '@/components/AppText';
import { radius, spacing } from '@/theme';

import { SHARING_TEXT } from '../constants';

// Camera apps read dark squares on a light background best, so the code
// stays black on white even in dark mode (on purpose, not a theme colour).
const QR_DARK = '#000000';
const QR_LIGHT = '#FFFFFF';
const QR_SIZE = 200;

type ShareQrCodeProps = {
  link: string;
  recipeName: string;
};

/** The recipe link as a QR code: a friend scans it and the recipe opens in Dishy. */
export function ShareQrCode({ link, recipeName }: ShareQrCodeProps) {
  return (
    <View style={styles.container}>
      <View
        style={styles.code}
        accessible
        accessibilityRole="image"
        accessibilityLabel={SHARING_TEXT.qrLabel(recipeName)}
        testID="share-qr-code"
      >
        <QRCode value={link} size={QR_SIZE} color={QR_DARK} backgroundColor={QR_LIGHT} ecl="M" />
      </View>
      <AppText variant="subtitle" style={styles.centre} numberOfLines={2}>
        {recipeName}
      </AppText>
      <AppText variant="caption" color="textMuted" selectable testID="share-qr-link">
        {link}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.sm },
  code: { padding: spacing.lg, borderRadius: radius.lg, backgroundColor: QR_LIGHT },
  centre: { textAlign: 'center' },
});
