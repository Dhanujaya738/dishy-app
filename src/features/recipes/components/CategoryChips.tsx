import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { Chip } from '@/components/Chip';
import { Skeleton } from '@/components/Skeleton';
import { layout, radius, spacing } from '@/theme';

import type { Category } from '../types';

type CategoryChipsProps = {
  categories: Category[] | undefined;
  /** null while a search is showing: no chip is highlighted then. */
  selected: string | null;
  onSelect: (category: string) => void;
};

const SKELETON_WIDTHS = [72, 88, 64, 96, 80];

/** Horizontal row of category filters that scrolls edge to edge. */
export function CategoryChips({ categories, selected, onSelect }: CategoryChipsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.scroll}
      contentContainerStyle={styles.row}
      accessibilityLabel="Recipe categories"
    >
      {categories
        ? categories.map(category => (
            <Chip
              key={category.id}
              label={category.name}
              selected={category.name === selected}
              onPress={() => onSelect(category.name)}
              testID={`category-${category.name}`}
            />
          ))
        : SKELETON_WIDTHS.map(width => (
            <View key={width}>
              <Skeleton width={width} height={40} radius={radius.pill} />
            </View>
          ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  // Bleed past the screen padding so chips scroll to the very edge.
  scroll: { marginHorizontal: -layout.screenGutter },
  row: { gap: spacing.sm, paddingHorizontal: layout.screenGutter, paddingVertical: spacing.xs },
});
