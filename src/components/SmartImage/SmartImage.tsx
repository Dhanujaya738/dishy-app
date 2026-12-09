import React, { useRef, useState } from 'react';
import { Animated, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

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
  const opacity = useRef(new Animated.Value(0)).current;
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
        <Animated.Image
          source={{ uri }}
          resizeMode="cover"
          style={[StyleSheet.absoluteFill, { opacity }]}
          onLoad={() =>
            Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true }).start()
          }
          onError={() => setFailed(true)}
        />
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
