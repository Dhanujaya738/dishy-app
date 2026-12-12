import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { GradientRing } from '@/components/GradientFill';
import { Skeleton } from '@/components/Skeleton';
import {
  flavourColors,
  layout,
  radius,
  spacing,
  useTheme,
  useThemedStyles,
  type ColorTokens,
} from '@/theme';

import type { Category } from '../types';
import { categoryFlavour } from '../utils/categoryFlavour';

type CategoryChipsProps = {
  categories: Category[] | undefined;
  /** null while a search is showing: no tile is highlighted then. */
  selected: string | null;
  onSelect: (category: string) => void;
};

const TILE_SIZE = 68;
const SKELETON_TILES = 5;

/**
 * Category filters as round photo tiles (like stories): a picture of the food
 * reads faster than a word. Each category has its own food colour (a soft
 * tint behind the photo), and the selected one gets a ring and bold label in
 * that colour, so it doesn't rely on colour alone.
 */
export function CategoryChips({ categories, selected, onSelect }: CategoryChipsProps) {
  const styles = useThemedStyles(createStyles);
  const { mode } = useTheme();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.scroll}
      contentContainerStyle={styles.row}
      accessibilityLabel="Recipe categories"
    >
      {categories
        ? categories.map(category => {
            const isSelected = category.name === selected;
            const flavour = categoryFlavour(category.name);
            const tint = flavourColors(flavour, mode);
            return (
              <Pressable
                key={category.id}
                onPress={() => onSelect(category.name)}
                accessibilityRole="button"
                accessibilityLabel={category.name}
                accessibilityState={{ selected: isSelected }}
                testID={`category-${category.name}`}
                style={({ pressed }) => [styles.tile, pressed && styles.pressed]}
              >
                <GradientRing active={isSelected} flavour={flavour}>
                  <View style={[styles.circle, { backgroundColor: tint.soft }]}>
                    {category.imageUrl ? (
                      <Image
                        source={{ uri: category.imageUrl }}
                        style={styles.image}
                        resizeMode="contain"
                        accessible={false}
                      />
                    ) : null}
                  </View>
                </GradientRing>
                <AppText
                  variant={isSelected ? 'bodyStrong' : 'caption'}
                  color="textMuted"
                  flavour={isSelected ? flavour : undefined}
                  numberOfLines={1}
                  style={styles.label}
                >
                  {category.name}
                </AppText>
              </Pressable>
            );
          })
        : Array.from({ length: SKELETON_TILES }, (_, index) => (
            <View key={index} style={styles.tile}>
              <Skeleton width={TILE_SIZE + 10} height={TILE_SIZE + 10} radius={radius.pill} />
              <Skeleton width={48} height={12} />
            </View>
          ))}
    </ScrollView>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    // Bleed past the screen padding so tiles scroll to the very edge.
    scroll: { marginHorizontal: -layout.screenGutter },
    row: { gap: spacing.md, paddingHorizontal: layout.screenGutter, paddingVertical: spacing.xs },
    tile: { alignItems: 'center', gap: spacing.xs, width: TILE_SIZE + 14 },
    pressed: { opacity: 0.7, transform: [{ scale: 0.96 }] },
    circle: {
      width: TILE_SIZE,
      height: TILE_SIZE,
      borderRadius: radius.pill,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surfaceMuted,
    },
    // The API photos are 320 x 200 cut-outs.
    image: { width: TILE_SIZE - 6, height: (TILE_SIZE - 6) * 0.625 },
    label: { textAlign: 'center' },
  });
