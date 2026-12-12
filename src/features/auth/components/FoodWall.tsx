import React, { useEffect } from 'react';
import { Image, StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { PhotoFade } from '@/components/GradientFill';
import { radius, spacing, useTheme } from '@/theme';

/**
 * Twelve of the sharpest, most colourful TheMealDB photos, bundled so the
 * first screen looks right even before the network answers.
 */
const DISHES = [
  require('@/assets/images/mosaic/dish_01.jpg'),
  require('@/assets/images/mosaic/dish_02.jpg'),
  require('@/assets/images/mosaic/dish_03.jpg'),
  require('@/assets/images/mosaic/dish_04.jpg'),
  require('@/assets/images/mosaic/dish_05.jpg'),
  require('@/assets/images/mosaic/dish_06.jpg'),
  require('@/assets/images/mosaic/dish_07.jpg'),
  require('@/assets/images/mosaic/dish_08.jpg'),
  require('@/assets/images/mosaic/dish_09.jpg'),
  require('@/assets/images/mosaic/dish_10.jpg'),
  require('@/assets/images/mosaic/dish_11.jpg'),
  require('@/assets/images/mosaic/dish_12.jpg'),
];

const COLUMNS = 4;
const PER_COLUMN = DISHES.length / COLUMNS;
const GAP = spacing.sm + 2;
/** One full loop of a column, in ms. Slow, so it feels calm rather than busy. */
const LOOP_MS = 38000;

type FoodWallProps = {
  height: number;
  /** Space taken by the status bar, so the logo sits below it. */
  topInset: number;
  /** Melt the bottom into the page. Off when something else covers the bottom. */
  fadeBottom?: boolean;
  children?: React.ReactNode;
};

/**
 * A tilted wall of food photos that drifts slowly, like a living menu, and
 * melts into the page at the bottom. Columns move in opposite directions.
 * Motion stops when the phone's "reduce motion" setting is on.
 * Purely decorative: screen readers skip it.
 */
export function FoodWall({ height, topInset, fadeBottom = true, children }: FoodWallProps) {
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const reduceMotion = useReducedMotion();
  const progress = useSharedValue(0);

  // The wall is wider than the screen so the tilt never shows its edges.
  const wallWidth = width * 1.5;
  const tile = (wallWidth - GAP * (COLUMNS - 1)) / COLUMNS;
  const loop = (tile + GAP) * PER_COLUMN;

  useEffect(() => {
    if (reduceMotion) {
      return undefined;
    }
    progress.value = withRepeat(withTiming(1, { duration: LOOP_MS, easing: Easing.linear }), -1);
    return () => cancelAnimation(progress);
  }, [progress, reduceMotion]);

  return (
    <View
      style={[styles.frame, { height }]}
      accessible={false}
      importantForAccessibility="no-hide-descendants"
    >
      <View
        style={[styles.wall, { width: wallWidth, left: (width - wallWidth) / 2, top: -tile * 0.9 }]}
      >
        {Array.from({ length: COLUMNS }, (_, column) => (
          <WallColumn
            key={column}
            dishes={DISHES.slice(column * PER_COLUMN, (column + 1) * PER_COLUMN)}
            tile={tile}
            loop={loop}
            progress={progress}
            direction={column % 2 === 0 ? 1 : -1}
            offset={column % 2 === 1 ? tile * 0.5 : 0}
          />
        ))}
      </View>
      {/* Dark at the top for the status bar and logo, the page colour at the bottom. */}
      <PhotoFade edge="top" height={topInset + 110} strength={0.55} />
      {fadeBottom ? (
        <PhotoFade edge="bottom" height="70%" strength={1} color={colors.background} />
      ) : null}
      <View style={[styles.overlay, { top: topInset + spacing.md }]}>{children}</View>
    </View>
  );
}

type WallColumnProps = {
  dishes: number[];
  tile: number;
  loop: number;
  progress: ReturnType<typeof useSharedValue<number>>;
  direction: 1 | -1;
  offset: number;
};

function WallColumn({ dishes, tile, loop, progress, direction, offset }: WallColumnProps) {
  const style = useAnimatedStyle(() => {
    // Down-moving columns start one loop higher so there is never a gap.
    const y = direction === 1 ? -loop + progress.value * loop : -progress.value * loop;
    return { transform: [{ translateY: y + offset }] };
  });

  // Repeated so the loop is seamless and the column covers a whole screen.
  const looped = [...dishes, ...dishes, ...dishes, ...dishes];
  return (
    <Animated.View style={[styles.column, style]}>
      {looped.map((source, index) => (
        <Image
          key={index}
          source={source}
          style={[styles.tile, { width: tile, height: tile }]}
          fadeDuration={0}
        />
      ))}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  frame: { overflow: 'hidden' },
  wall: {
    position: 'absolute',
    flexDirection: 'row',
    gap: GAP,
    transform: [{ rotate: '-12deg' }],
  },
  column: { gap: GAP },
  tile: { borderRadius: radius.lg },
  overlay: { position: 'absolute', left: 0, right: 0 },
});
