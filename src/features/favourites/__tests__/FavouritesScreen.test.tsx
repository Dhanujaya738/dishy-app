import React from 'react';
import { fireEvent, screen } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';

import { MainTabs } from '@/navigation/MainTabs';
import { mealDbApi } from '@/api/mealDbApi';
import { createAppStore, type AppStore } from '@/redux/store';
import { loginSuccess } from '@/features/auth/redux/authSlice';
import { favouritesKeyFor, storage } from '@/services/storage';

import { fixtureUser } from '../../../../test/fixtures/auth';

import { curry, pie } from '../../../../test/fixtures/favourites';
import {
  fixtureCategories,
  fixtureMealSummaries,
  MEALDB_PATHS,
} from '../../../../test/fixtures/meals';
import { mockFetch } from '../../../../test/mockFetch';
import { renderWithProviders } from '../../../../test/renderWithProviders';

let store: AppStore;

async function openFavouritesTab() {
  store = createAppStore();
  store.dispatch(loginSuccess({ token: 'token', user: fixtureUser }));
  await renderWithProviders(
    <NavigationContainer>
      <MainTabs />
    </NavigationContainer>,
    { store },
  );
  await fireEvent.press(screen.getByRole('button', { name: /^Favourites/ }));
}

beforeEach(() => {
  storage.clearAll();
  mockFetch({
    [MEALDB_PATHS.categories]: { status: 200, body: { categories: fixtureCategories } },
    [MEALDB_PATHS.filter]: { status: 200, body: { meals: fixtureMealSummaries } },
    [MEALDB_PATHS.random]: { status: 200, body: { meals: null } },
  });
});

afterEach(() => {
  store.dispatch(mealDbApi.util.resetApiState());
});

describe('FavouritesScreen', () => {
  test('with nothing saved, explains how to save and offers a way back to recipes', async () => {
    await openFavouritesTab();

    expect(await screen.findByText('No favourites yet')).toBeTruthy();
    expect(screen.getByText('Browse recipes')).toBeTruthy();
  });

  test('lists saved recipes, newest first, with a count in the tab label', async () => {
    storage.set(favouritesKeyFor(fixtureUser.id), JSON.stringify([pie, curry]));
    await openFavouritesTab();

    expect(await screen.findByTestId('favourites-count')).toHaveTextContent('2 saved recipes');
    expect(screen.getByLabelText('Favourites, 2 saved recipes')).toBeTruthy();
    expect(screen.getAllByTestId(/^favourite-row-/).map(row => row.props.testID)).toEqual([
      `favourite-row-${pie.id}`,
      `favourite-row-${curry.id}`,
    ]);
  });

  test('removing a recipe can be undone', async () => {
    storage.set(favouritesKeyFor(fixtureUser.id), JSON.stringify([pie, curry]));
    await openFavouritesTab();

    await fireEvent.press(await screen.findByLabelText('Save Beef and Mustard Pie to favourites'));
    expect(screen.queryByTestId(`favourite-row-${pie.id}`)).toBeNull();
    expect(screen.getByTestId('favourites-count')).toHaveTextContent('1 saved recipe');

    await fireEvent.press(screen.getByText('Undo'));
    expect(await screen.findByTestId(`favourite-row-${pie.id}`)).toBeTruthy();
    expect(store.getState().favourites.items).toEqual([pie, curry]);
  });
});
