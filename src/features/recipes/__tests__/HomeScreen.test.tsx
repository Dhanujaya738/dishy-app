import React from 'react';
import { fireEvent, screen } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';

import { mealDbApi } from '@/api/mealDbApi';
import { HomeStack } from '@/navigation/HomeStack';
import { createAppStore, type AppStore } from '@/redux/store';
import { storage } from '@/services/storage';

import {
  fixtureCategories,
  fixtureMeal,
  fixtureMealSummaries,
  MEALDB_PATHS,
} from '../../../../test/fixtures/meals';
import { mockFetch } from '../../../../test/mockFetch';
import { renderWithProviders } from '../../../../test/renderWithProviders';

let store: AppStore;

const ok = (body: unknown) => ({ status: 200, body });

function mockMealDb(overrides: Parameters<typeof mockFetch>[0] = {}) {
  mockFetch({
    [MEALDB_PATHS.categories]: ok({ categories: fixtureCategories }),
    [MEALDB_PATHS.filter]: ok({ meals: fixtureMealSummaries }),
    [MEALDB_PATHS.lookup]: ok({ meals: [fixtureMeal] }),
    ...overrides,
  });
}

function renderHome() {
  store = createAppStore();
  return renderWithProviders(
    <NavigationContainer>
      <HomeStack />
    </NavigationContainer>,
    { store },
  );
}

beforeEach(() => storage.clearAll());

afterEach(() => {
  store.dispatch(mealDbApi.util.resetApiState());
});

describe('HomeScreen', () => {
  it('shows the recipe of the day and recipes for the default category', async () => {
    mockMealDb();
    await renderHome();

    expect(await screen.findByText('Chicken Handi')).toBeTruthy();
    expect(screen.getByTestId('home-section-title')).toHaveTextContent('Popular in Chicken');
    expect(screen.getByTestId('recipe-of-the-day')).toBeTruthy();
  });

  it('explains an empty search and clears it with one tap', async () => {
    mockMealDb({ [MEALDB_PATHS.search]: ok({ meals: null }) });
    await renderHome();
    await screen.findByText('Chicken Handi');

    const search = screen.getByTestId('home-search');
    await fireEvent.changeText(search, 'zzz');
    await fireEvent(search, 'submitEditing', { nativeEvent: { text: 'zzz' } });

    expect(await screen.findByTestId('home-no-results')).toBeTruthy();
    expect(screen.getByTestId('home-section-title')).toHaveTextContent('Results for "zzz"', {
      exact: true,
    });

    await fireEvent.press(screen.getByText('Clear search'));

    expect(await screen.findByText('Chicken Handi')).toBeTruthy();
    expect(screen.getByTestId('home-section-title')).toHaveTextContent('Popular in Chicken');
  });

  it('shows a friendly offline message, and "Try again" brings the whole of Home back', async () => {
    // Each request fails twice: the app quietly retries a dropped connection once.
    const offlineThen = <T,>(response: T) => [
      'network-error' as const,
      'network-error' as const,
      response,
    ];
    mockMealDb({
      [MEALDB_PATHS.filter]: offlineThen(ok({ meals: fixtureMealSummaries })),
      [MEALDB_PATHS.categories]: offlineThen(ok({ categories: fixtureCategories })),
      [MEALDB_PATHS.lookup]: offlineThen(ok({ meals: [fixtureMeal] })),
    });
    await renderHome();

    expect(await screen.findByText('No connection')).toBeTruthy();
    expect(screen.queryByTestId('recipe-of-the-day')).toBeNull();

    await fireEvent.press(screen.getByText('Try again'));

    expect(await screen.findByText('Chicken Handi')).toBeTruthy();
    // Not only the list: the category chips and the recipe of the day return too.
    expect(await screen.findByRole('button', { name: 'Beef' })).toBeTruthy();
    expect(await screen.findByTestId('recipe-of-the-day')).toBeTruthy();
  });

  it('a short connection drop is retried by itself, without an error', async () => {
    mockMealDb({
      [MEALDB_PATHS.filter]: ['network-error', ok({ meals: fixtureMealSummaries })],
      [MEALDB_PATHS.categories]: ok({ categories: fixtureCategories }),
      [MEALDB_PATHS.lookup]: ok({ meals: [fixtureMeal] }),
    });
    await renderHome();

    expect(await screen.findByText('Chicken Handi', {}, { timeout: 3000 })).toBeTruthy();
    expect(screen.queryByText('No connection')).toBeNull();
  });
});
