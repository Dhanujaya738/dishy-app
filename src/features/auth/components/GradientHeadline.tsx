import React, { useEffect, useId, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown, FadeOutUp, useReducedMotion } from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Stop, Text as SvgText, TSpan } from 'react-native-svg';

import { fontFamily, useTheme } from '@/theme';

/**
 * How long each word stays before the next one rolls in.
 * Keep the words short (about 6 letters): with the tail they must fit on one
 * line of a small phone at this size.
 */
const WORD_MS = 2200;
const FONT_SIZE = 48;
// Room below the baseline for the tails of g, y and p.
const LINE_HEIGHT = Math.round(FONT_SIZE * 1.38);
const BASELINE = Math.round(FONT_SIZE * 1.02);

type GradientHeadlineProps = {
  /** Words that take turns, painted in the sunset gradient. One word = no animation. */
  words: readonly string[];
  /** Plain text after the word, on the same line. */
  tail?: string;
};

/**
 * A big serif line where the first word is painted in the sunset gradient
 * and rolls to the next word every couple of seconds ("spicy", "cosy"…).
 * Drawn with SVG, because React Native text can't be filled with a gradient.
 * Decorative: the screen gives screen readers the full sentence instead.
 * With "reduce motion" on, the first word simply stays.
 */
export function GradientHeadline({ words, tail = '' }: GradientHeadlineProps) {
  const { colors } = useTheme();
  const reduceMotion = useReducedMotion();
  const id = `headline-${useId().replace(/:/g, '')}`;
  const [index, setIndex] = useState(0);
  const animate = words.length > 1 && !reduceMotion;

  useEffect(() => {
    if (!animate) {
      return undefined;
    }
    const timer = setInterval(() => setIndex(i => (i + 1) % words.length), WORD_MS);
    return () => clearInterval(timer);
  }, [animate, words.length]);

  const word = words[index] ?? '';

  return (
    <View style={styles.line} importantForAccessibility="no-hide-descendants">
      <Animated.View
        key={word}
        entering={animate ? FadeInDown.duration(450) : undefined}
        exiting={animate ? FadeOutUp.duration(300) : undefined}
        style={StyleSheet.absoluteFill}
      >
        <Svg width="100%" height={LINE_HEIGHT} accessible={false}>
          <Defs>
            <LinearGradient id={id} x1="0" y1="0" x2="1" y2="0.3">
              <Stop offset="0" stopColor={colors.gradientStart} />
              <Stop offset="0.5" stopColor={colors.gradientMiddle} />
              <Stop offset="1" stopColor={colors.gradientEnd} />
            </LinearGradient>
          </Defs>
          <SvgText x="0" y={BASELINE} fontFamily={fontFamily.displayBold} fontSize={FONT_SIZE}>
            <TSpan fill={`url(#${id})`}>{word}</TSpan>
            {tail ? <TSpan fill={colors.text}>{` ${tail}`}</TSpan> : null}
          </SvgText>
        </Svg>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  line: { height: LINE_HEIGHT, overflow: 'hidden' },
});
