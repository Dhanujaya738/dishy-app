import React, { useCallback, useRef, useState } from 'react';
import { useScrollToTop } from '@react-navigation/native';
import {
  FlatList,
  Keyboard,
  Pressable,
  RefreshControl,
  StyleSheet,
  View,
  useWindowDimensions,
  type ListRenderItem,
} from 'react-native';

import { AppText } from '@/components/AppText';
import { Avatar } from '@/components/Avatar';
import { EmptyState } from '@/components/EmptyState';
import { Aurora, GradientRing } from '@/components/GradientFill';
import { ErrorState } from '@/components/ErrorState';
import { Screen } from '@/components/Screen';
import { useStatusBarScrim } from '@/components/StatusBarScrim';
import { SearchBar } from '@/components/SearchBar';
import { useAuth } from '@/features/auth/hooks/useAuth';
import type { HomeScreenProps } from '@/navigation/types';
import { layout, radius, spacing, useTheme } from '@/theme';

import {
  useGetCategoriesQuery,
  useGetRecipesByCategoryQuery,
  useSearchRecipesQuery,
} from '../api/recipes.api';
import { CategoryChips } from '../components/CategoryChips';
import { RecipeCard, RecipeCardSkeleton } from '../components/RecipeCard';
import { RecipeOfTheDayCard, RecipeOfTheDaySkeleton } from '../components/RecipeOfTheDayCard';
import { DEFAULT_CATEGORY, GRID_COLUMNS, RECIPES_TEXT } from '../constants';
import { useRecipeOfTheDay } from '../hooks/useRecipeOfTheDay';
import type { RecipeSummary } from '../types';
import { getGreeting } from '../utils/getGreeting';

const GRID_GAP = spacing.md;
const SKELETON_CARDS = 6;
const AURORA_HEIGHT = 460;
const keyExtractor = (item: RecipeSummary) => item.id;

export function HomeScreen({ navigation }: HomeScreenProps<'Home'>) {
  const { user } = useAuth();
  const { colors } = useTheme();
  const { width } = useWindowDimensions();

  const columns = width >= layout.tabletMinWidth ? GRID_COLUMNS.tablet : GRID_COLUMNS.phone;
  const cardWidth = Math.floor(
    (width - layout.screenGutter * 2 - GRID_GAP * (columns - 1)) / columns,
  );

  // Tapping the Home tab while already on Home scrolls back to the top.
  const listRef = useRef<FlatList<RecipeSummary>>(null);
  const { onScroll, scrim, topInset } = useStatusBarScrim();
  useScrollToTop(listRef);

  const [category, setCategory] = useState(DEFAULT_CATEGORY);
  const [searchText, setSearchText] = useState('');
  // The search that actually ran. Typing alone doesn't search; the keyboard's search key does.
  const [query, setQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const categories = useGetCategoriesQuery();
  const byCategory = useGetRecipesByCategoryQuery(category, { skip: query !== '' });
  const search = useSearchRecipesQuery(query, { skip: query === '' });
  const list = query ? search : byCategory;
  // currentData is undefined while a *new* category or search loads, so the
  // skeleton shows instead of the old list.
  const recipes = list.currentData;
  const hero = useRecipeOfTheDay();

  const openRecipe = useCallback(
    (recipe: { id: string }) => navigation.navigate('RecipeDetail', { recipeId: recipe.id }),
    [navigation],
  );

  const runSearch = (text: string) => {
    Keyboard.dismiss();
    setQuery(text.trim());
  };

  const clearSearch = () => {
    setSearchText('');
    setQuery('');
  };

  const selectCategory = (name: string) => {
    clearSearch();
    setCategory(name);
  };

  // Reloads everything on Home. "Try again" uses it too, so after a lost
  // connection the categories and the recipe of the day come back with the list.
  const reloadAll = () =>
    Promise.allSettled([
      list.refetch(),
      categories.refetch(),
      // Only reload the recipe of the day if it failed; otherwise it is already on screen.
      hero.recipe ? Promise.resolve() : hero.refetch(),
    ]);

  const refresh = async () => {
    setRefreshing(true);
    await reloadAll();
    setRefreshing(false);
  };

  // Stable callbacks so the memoised cards only re-render when their own recipe changes.
  const renderItem = useCallback<ListRenderItem<RecipeSummary>>(
    ({ item }) => <RecipeCard recipe={item} width={cardWidth} onPress={openRecipe} />,
    [cardWidth, openRecipe],
  );

  const sectionTitle = query
    ? recipes
      ? RECIPES_TEXT.resultsFor(query, recipes.length)
      : null
    : RECIPES_TEXT.popularIn(category);

  const header = (
    <View style={styles.header}>
      <View style={styles.greetingRow}>
        <View style={styles.greetingText}>
          <AppText variant="label" color="primary">
            {getGreeting()},
          </AppText>
          <AppText variant="display" accessibilityRole="header" numberOfLines={1}>
            {user?.firstName ?? 'friend'}
          </AppText>
          <AppText color="textMuted">{RECIPES_TEXT.homeQuestion}</AppText>
        </View>
        {user ? (
          <Pressable
            onPress={() => navigation.navigate('ProfileTab')}
            accessibilityRole="button"
            accessibilityLabel="Open your profile"
            hitSlop={8}
          >
            <GradientRing>
              <Avatar name={`${user.firstName} ${user.lastName}`} imageUrl={user.image} size={48} />
            </GradientRing>
          </Pressable>
        ) : null}
      </View>

      <SearchBar
        value={searchText}
        onChangeText={setSearchText}
        onSubmit={runSearch}
        onClear={clearSearch}
        testID="home-search"
      />

      {query ? null : hero.isLoading ? (
        <RecipeOfTheDaySkeleton />
      ) : hero.recipe ? (
        <RecipeOfTheDayCard recipe={hero.recipe} onPress={openRecipe} />
      ) : null}

      {categories.isError ? null : (
        <CategoryChips
          categories={categories.data}
          selected={query ? null : category}
          onSelect={selectCategory}
        />
      )}

      {sectionTitle ? (
        <View style={styles.sectionRow}>
          <AppText
            variant="title"
            accessibilityRole="header"
            testID="home-section-title"
            style={styles.sectionTitle}
          >
            {sectionTitle}
          </AppText>
          {recipes && !query ? (
            <View style={[styles.countPill, { backgroundColor: colors.primarySoft }]}>
              <AppText variant="caption" color="primary">
                {RECIPES_TEXT.recipeCount(recipes.length)}
              </AppText>
            </View>
          ) : null}
        </View>
      ) : null}
    </View>
  );

  const emptyContent = () => {
    if (list.isError) {
      return <ErrorState error={list.error} onRetry={reloadAll} testID="home-error" />;
    }
    if (!recipes) {
      return (
        <View style={styles.skeletonGrid}>
          {Array.from({ length: SKELETON_CARDS }, (_, index) => (
            <RecipeCardSkeleton key={index} width={cardWidth} />
          ))}
        </View>
      );
    }
    if (query) {
      return (
        <EmptyState
          icon="search"
          title={RECIPES_TEXT.noResultsTitle}
          message={RECIPES_TEXT.noResultsMessage(query)}
          actionLabel={RECIPES_TEXT.clearSearch}
          actionIcon="x"
          onAction={clearSearch}
          testID="home-no-results"
        />
      );
    }
    return (
      <EmptyState
        icon="inbox"
        title={RECIPES_TEXT.emptyCategoryTitle}
        message={RECIPES_TEXT.emptyCategoryMessage}
      />
    );
  };

  return (
    <Screen
      padded={false}
      // The list scrolls under the status bar; the scrim covers it once scrolled.
      edges={['left', 'right']}
      backdrop={<Aurora height={AURORA_HEIGHT} />}
    >
      <FlatList
        ref={listRef}
        // Changing the column count needs a fresh list (React Native rule).
        key={`grid-${columns}`}
        data={recipes ?? []}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        numColumns={columns}
        columnWrapperStyle={styles.row}
        ListHeaderComponent={header}
        ListEmptyComponent={emptyContent()}
        contentContainerStyle={[styles.content, { paddingTop: topInset + spacing.lg }]}
        onScroll={onScroll}
        scrollEventThrottle={16}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
        initialNumToRender={6}
        windowSize={7}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
            colors={[colors.primary]}
            tintColor={colors.primary}
            progressBackgroundColor={colors.surface}
          />
        }
        testID="home-list"
      />
      {scrim}
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: layout.screenGutter,
    paddingBottom: spacing.xxl,
    gap: GRID_GAP,
  },
  header: { gap: spacing.lg, marginBottom: spacing.xs },
  greetingRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  greetingText: { flex: 1, gap: spacing.xxs },
  row: { gap: GRID_GAP },
  sectionRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  sectionTitle: { flex: 1 },
  countPill: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radius.pill,
  },
  skeletonGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: GRID_GAP },
});
