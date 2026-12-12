import React, { useState } from 'react';
import { Image, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { Icon } from '@/components/Icon';
import { useThemedStyles, type ColorTokens } from '@/theme';

type SmartImageProps = {
  uri: string | null;
  style?: StyleProp<ViewStyle>;
  /** Icon size for the "no picture" fallback. */
  fallbackIconSize?: number;
  testID?: string;
};

/**
 * Remote image with a calm loading state: a tinted box first, the photo
 * fades in when ready, and a plate icon if the photo is missing or fails.
 * Photos here are decorative (the name is always written next to them),
 * so screen readers skip them.
 */
export function SmartImage({ uri, style, fallbackIconSize = 28, testID }: SmartImageProps) {
  const styles = useThemedStyles(createStyles);
  // Reanimated, like the rest of the app's motion: the old Animated API's fade
  // was not always drawn inside Reanimated layout animations (blank photos).
  const opacity = useSharedValue(0);
  const fadeStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));
  const [failed, setFailed] = useState(false);

  const showFallback = !uri || failed;

  return (
    <View
      style={[styles.box, style]}
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      testID={testID}
    >
      {showFallback ? (
        <Icon name="image" size={fallbackIconSize} color="textMuted" />
      ) : (
        <Animated.View style={[StyleSheet.absoluteFill, fadeStyle]}>
          <Image
            source={{ uri }}
            resizeMode="cover"
            // Android: decode the whole photo and let the GPU scale it. The default
            // "auto" downsamples while decoding, which looked softer on cards.
            resizeMethod="scale"
            // We fade in ourselves, so turn off Android's built-in fade.
            fadeDuration={0}
            style={StyleSheet.absoluteFill}
            onLoad={() => {
              opacity.value = withTiming(1, { duration: 200 });
            }}
            onError={() => setFailed(true)}
          />
        </Animated.View>
      )}
    </View>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    box: {
      overflow: 'hidden',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surfaceMuted,
    },
  });
