import React, { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { GradientFill } from '@/components/GradientFill';
import { fontFamily, radius, useThemedStyles, type ColorTokens } from '@/theme';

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

/**
 * DummyJSON's `/icon/<name>/<size>` links are not photos but generated
 * pattern icons, which clash with the rest of the design. Those are treated
 * as "no photo", so the user gets the gradient monogram instead.
 */
export function isGeneratedIcon(url: string | undefined): boolean {
  return Boolean(url && /^https:\/\/dummyjson\.com\/icon\//.test(url));
}

/** Profile photo, or the person's initials on the sunset gradient, so there is never an empty circle. */
export function Avatar({ name, imageUrl, size = 48 }: AvatarProps) {
  const styles = useThemedStyles(createStyles);
  const [failed, setFailed] = useState(false);
  const circle = { width: size, height: size, borderRadius: radius.pill };
  const showImage = Boolean(imageUrl) && !isGeneratedIcon(imageUrl) && !failed;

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
        <>
          <GradientFill />
          <AppText
            color="onGradient"
            style={[styles.initials, { fontSize: size * 0.4, lineHeight: size * 0.5 }]}
          >
            {getInitials(name)}
          </AppText>
        </>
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
      backgroundColor: colors.gradientMiddle,
    },
    initials: { fontFamily: fontFamily.displayBold },
  });
