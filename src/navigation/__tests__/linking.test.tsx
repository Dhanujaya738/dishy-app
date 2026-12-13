import React from 'react';
import { Linking } from 'react-native';
import { act, fireEvent, screen } from '@testing-library/react-native';

import { mealDbApi } from '@/api/mealDbApi';
import { initialAuthState } from '@/features/auth/redux/authSlice';
import { saveUser } from '@/features/auth/utils/userStorage';
import { RootNavigator } from '@/navigation/RootNavigator';
import { routeIncomingLink } from '@/navigation/linking';
import { createAppStore, type AppStore } from '@/redux/store';
import { clearTokens, saveTokens } from '@/services/secureStorage';
import { storage } from '@/services/storage';

import {
  fixtureLoginResponse,
  fixtureTokens,
  fixtureUser,
  TEST_ACCOUNT,
} from '../../../test/fixtures/auth';
import {
  fixtureCategories,
  fixtureMeal,
  fixtureMealSummaries,
  MEALDB_PATHS,
} from '../../../test/fixtures/meals';
import { mockFetch } from '../../../test/mockFetch';
import { renderWithProviders } from '../../../test/renderWithProviders';

const LINK = 'dishy://recipe/52772';
const getInitialURL = Linking.getInitialURL as jest.Mock;
const addEventListener = Linking.addEventListener as jest.Mock;

let store: AppStore;

beforeEach(async () => {
  storage.clearAll();
  await clearTokens();
  getInitialURL.mockResolvedValue(null);
  addEventListener.mockClear();
  mockFetch({
    '/auth/login': { status: 200, body: fixtureLoginResponse },
    '/auth/me': { status: 200, body: fixtureUser },
    [MEALDB_PATHS.categories]: { status: 200, body: { categories: fixtureCategories } },
    [MEALDB_PATHS.filter]: { status: 200, body: { meals: fixtureMealSummaries } },
    [MEALDB_PATHS.lookup]: { status: 200, body: { meals: [fixtureMeal] } },
  });
});

afterEach(() => {
  store?.dispatch(mealDbApi.util.resetApiState());
});

describe('routeIncomingLink', () => {
  it('lets the navigator open a recipe link when signed in', () => {
    store = createAppStore({
      auth: { ...initialAuthState, token: 'token', user: fixtureUser, restoring: false },
    });

    expect(routeIncomingLink(LINK, store)).toBe(LINK);
    expect(store.getState().deepLink.pendingRecipeId).toBeNull();
  });

  it('remembers the recipe for later when signed out', () => {
    store = createAppStore();

    expect(routeIncomingLink(LINK, store)).toBeNull();
    expect(store.getState().deepLink.pendingRecipeId).toBe('52772');
  });

  it.each([null, 'dishy://recipe/abc', 'https://example.com'])('ignores %p', url => {
    store = createAppStore();

    expect(routeIncomingLink(url, store)).toBeNull();
    expect(store.getState().deepLink.pendingRecipeId).toBeNull();
  });
});

describe('opening a shared link', () => {
  it('signed out: asks to sign in, then lands on the recipe with Home behind it', async () => {
    getInitialURL.mockResolvedValue(LINK);
    store = createAppStore();
    await renderWithProviders(<RootNavigator />, { store });

    expect(await screen.findByText('Sign in to open the shared recipe')).toBeTruthy();

    await fireEvent.changeText(screen.getByTestId('signin-username'), TEST_ACCOUNT.username);
    await fireEvent.changeText(screen.getByTestId('signin-password'), TEST_ACCOUNT.password);
    await fireEvent.press(screen.getByTestId('signin-submit'));

    expect(await screen.findByTestId('recipe-title')).toHaveTextContent(fixtureMeal.strMeal);
    expect(store.getState().deepLink.pendingRecipeId).toBeNull();

    await fireEvent.press(screen.getByTestId('recipe-back'));
    expect(await screen.findByTestId('home-search')).toBeTruthy();
  });

  it('signed out: the hint can be dismissed to forget the link', async () => {
    getInitialURL.mockResolvedValue(LINK);
    store = createAppStore();
    await renderWithProviders(<RootNavigator />, { store });

    await screen.findByTestId('signin-pending-link');
    await fireEvent.press(screen.getByRole('button', { name: 'Dismiss message' }));

    expect(screen.queryByTestId('signin-pending-link')).toBeNull();
    expect(store.getState().deepLink.pendingRecipeId).toBeNull();
  });

  it('signed in: a cold-start link opens the recipe straight away', async () => {
    await saveTokens(fixtureTokens);
    saveUser(fixtureUser);
    getInitialURL.mockResolvedValue(LINK);
    store = createAppStore();
    await renderWithProviders(<RootNavigator />, { store });

    expect(await screen.findByTestId('recipe-title')).toHaveTextContent(fixtureMeal.strMeal);
  });

  it('signed in: a link that arrives while the app is open opens the recipe', async () => {
    await saveTokens(fixtureTokens);
    saveUser(fixtureUser);
    store = createAppStore();
    await renderWithProviders(<RootNavigator />, { store });
    await screen.findByTestId('home-search');

    const onUrl = addEventListener.mock.calls.find(([type]) => type === 'url')?.[1];
    expect(onUrl).toBeDefined();
    await act(async () => onUrl({ url: LINK }));

    expect(await screen.findByTestId('recipe-title')).toHaveTextContent(fixtureMeal.strMeal);
  });
});
