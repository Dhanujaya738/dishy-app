import React from 'react';
import { fireEvent, screen, waitFor } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';

import { mealDbApi } from '@/api/mealDbApi';
import { loginSuccess } from '@/features/auth/redux/authSlice';
import { favouriteToggled } from '@/features/favourites/redux/favouritesSlice';
import { MainTabs } from '@/navigation/MainTabs';
import { createAppStore, type AppStore } from '@/redux/store';
import { storage } from '@/services/storage';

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

async function openProfile() {
  store = createAppStore();
  store.dispatch(loginSuccess({ token: 'token', user: fixtureUser }));
  store.dispatch(favouriteToggled(curry));
  store.dispatch(favouriteToggled(pie));
  await renderWithProviders(
    <NavigationContainer>
      <MainTabs />
    </NavigationContainer>,
    { store },
  );
  await fireEvent.press(screen.getByRole('button', { name: /^Profile/ }));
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

describe('ProfileScreen', () => {
  test('shows who is signed in and how many recipes they saved', async () => {
    await openProfile();

    expect(screen.getByText('Emily Johnson')).toBeTruthy();
    expect(screen.getByTestId('profile-saved-count')).toHaveTextContent('2');
  });

  test('"Saved recipes" opens the Favourites tab', async () => {
    await openProfile();

    await fireEvent.press(screen.getByTestId('profile-saved'));

    expect(await screen.findByTestId('favourites-count')).toHaveTextContent('2 saved recipes');
  });

  test('log out asks first, and "Stay signed in" keeps you signed in', async () => {
    await openProfile();

    await fireEvent.press(screen.getByTestId('profile-logout'));
    expect(screen.getByText('Log out of Dishy?')).toBeTruthy();

    await fireEvent.press(screen.getByTestId('logout-cancel'));
    expect(store.getState().auth.token).toBe('token');
  });

  test('confirming signs you out and clears the list from memory', async () => {
    await openProfile();

    await fireEvent.press(screen.getByTestId('profile-logout'));
    await fireEvent.press(screen.getByTestId('logout-confirm'));

    await waitFor(() => expect(store.getState().auth.token).toBeNull());
    expect(store.getState().favourites.items).toEqual([]);
  });
});
