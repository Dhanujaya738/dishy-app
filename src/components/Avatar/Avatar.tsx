import React, { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { radius, useThemedStyles, type ColorTokens } from '@/theme';

type AvatarProps = {
  name: string;
  imageUrl?: string;
  size?: number;
};

/** First letters of the first two words: "Emily Johnson" -> "EJ". */
export function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(word => word.charAt(0).toUpperCase())
    .join('');
}

/** Profile photo with an initials fallback, so there is never an empty circle. */
export function Avatar({ name, imageUrl, size = 48 }: AvatarProps) {
  const styles = useThemedStyles(createStyles);
  const [failed, setFailed] = useState(false);
  const circle = { width: size, height: size, borderRadius: radius.pill };
  const showImage = Boolean(imageUrl) && !failed;

  return (
    <View
      style={[styles.base, circle]}
      accessible
      accessibilityRole="image"
      accessibilityLabel={`${name}'s profile picture`}
    >
      {showImage ? (
        <Image source={{ uri: imageUrl }} style={circle} onError={() => setFailed(true)} />
      ) : (
        <AppText variant="subtitle" color="primary" style={{ fontSize: size * 0.38 }}>
          {getInitials(name)}
        </AppText>
      )}
    </View>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    base: {
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      backgroundColor: colors.primarySoft,
    },
  });
