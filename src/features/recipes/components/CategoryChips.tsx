import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { GradientRing } from '@/components/GradientFill';
import { Skeleton } from '@/components/Skeleton';
import { layout, radius, spacing, useThemedStyles, type ColorTokens } from '@/theme';

import type { Category } from '../types';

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
 * reads faster than a word. The selected one gets the sunset gradient ring and
 * a bold label, so it doesn't rely on colour alone.
 */
export function CategoryChips({ categories, selected, onSelect }: CategoryChipsProps) {
  const styles = useThemedStyles(createStyles);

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
                <GradientRing active={isSelected}>
                  <View style={[styles.circle, isSelected && styles.circleSelected]}>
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
                  color={isSelected ? 'primary' : 'textMuted'}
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
    circleSelected: { backgroundColor: colors.primarySoft },
    // The API photos are 320 x 200 cut-outs.
    image: { width: TILE_SIZE - 6, height: (TILE_SIZE - 6) * 0.625 },
    label: { textAlign: 'center' },
  });
