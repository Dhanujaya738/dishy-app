import React, { useCallback, useRef } from 'react';
import { StyleSheet, View, type FlatList } from 'react-native';
import Animated, { FadeIn, FadeOut, LinearTransition } from 'react-native-reanimated';
import { useScrollToTop } from '@react-navigation/native';

import { AppText } from '@/components/AppText';
import { EmptyState } from '@/components/EmptyState';
import { Aurora } from '@/components/GradientFill';
import { Screen } from '@/components/Screen';
import { useStatusBarScrim } from '@/components/StatusBarScrim';
import type { RecipeSummary } from '@/features/recipes/types';
import type { FavouritesScreenProps } from '@/navigation/types';
import { useAppSelector } from '@/redux/hooks';
import { layout, spacing } from '@/theme';

import { FavouriteRow } from '../components/FavouriteRow';
import { FAVOURITES_TEXT } from '../constants';
import { selectFavourites } from '../redux/favouritesSelectors';

/**
 * Saved recipes, newest first. Works offline: everything shown here comes
 * from the phone. Removing a row animates the others into place, and Undo
 * puts it back.
 */
export function FavouritesScreen({ navigation }: FavouritesScreenProps<'Favourites'>) {
  const favourites = useAppSelector(selectFavourites);
  const listRef = useRef<FlatList<RecipeSummary>>(null);
  const { onScroll, scrim, topInset } = useStatusBarScrim();
  useScrollToTop(listRef);

  const openRecipe = useCallback(
    (recipe: RecipeSummary) => navigation.navigate('RecipeDetail', { recipeId: recipe.id }),
    [navigation],
  );

  const renderItem = useCallback(
    ({ item }: { item: RecipeSummary }) => (
      <Animated.View entering={FadeIn.duration(200)} exiting={FadeOut.duration(150)}>
        <FavouriteRow recipe={item} onPress={openRecipe} />
      </Animated.View>
    ),
    [openRecipe],
  );

  return (
    <Screen
      padded={false}
      // The list scrolls under the status bar; the scrim covers it once scrolled.
      edges={['left', 'right']}
      backdrop={<Aurora height={360} />}
    >
      <Animated.FlatList
        ref={listRef}
        data={favourites}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        itemLayoutAnimation={LinearTransition.duration(200)}
        ListHeaderComponent={
          <View style={styles.header}>
            <AppText variant="title" accessibilityRole="header">
              {FAVOURITES_TEXT.title}
            </AppText>
            {favourites.length > 0 ? (
              <AppText color="textMuted" testID="favourites-count">
                {FAVOURITES_TEXT.count(favourites.length)}
              </AppText>
            ) : null}
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            icon="heart"
            title={FAVOURITES_TEXT.emptyTitle}
            message={FAVOURITES_TEXT.emptyMessage}
            actionLabel={FAVOURITES_TEXT.browse}
            actionIcon="search"
            onAction={() => navigation.navigate('HomeTab', { screen: 'Home' })}
            testID="favourites-empty"
          />
        }
        contentContainerStyle={[
          styles.content,
          { paddingTop: topInset + spacing.lg },
          favourites.length === 0 && styles.emptyContent,
        ]}
        onScroll={onScroll}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        testID="favourites-list"
      />
      {scrim}
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: layout.screenGutter,
    paddingBottom: spacing.xxl,
    gap: spacing.md,
  },
  // Lets the empty state sit in the middle of the screen.
  emptyContent: { flexGrow: 1 },
  header: { gap: spacing.xxs, marginBottom: spacing.sm },
});
