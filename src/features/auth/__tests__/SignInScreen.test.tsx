import React from 'react';
import { fireEvent, screen, waitFor } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';

import { dummyJsonApi } from '@/api/dummyJsonApi';
import { AuthStack } from '@/navigation/AuthStack';
import { createAppStore, type AppStore } from '@/redux/store';

import { fixtureLoginResponse, fixtureUser, TEST_ACCOUNT } from '../../../../test/fixtures/auth';
import { mockFetch } from '../../../../test/mockFetch';
import { renderWithProviders } from '../../../../test/renderWithProviders';
import { VALIDATION_MESSAGES } from '../constants';

let store: AppStore;

const renderSignIn = () => {
  store = createAppStore();
  return renderWithProviders(
    <NavigationContainer>
      <AuthStack />
    </NavigationContainer>,
    { store },
  );
};

// Stop RTK Query's cache timers so Jest can exit cleanly.
afterEach(() => {
  store.dispatch(dummyJsonApi.util.resetApiState());
});

describe('SignInScreen', () => {
  it('shows field errors when submitted empty', async () => {
    await renderSignIn();

    await fireEvent.press(screen.getByTestId('signin-submit'));

    expect(await screen.findByText(VALIDATION_MESSAGES.usernameRequired)).toBeTruthy();
    expect(screen.getByText(VALIDATION_MESSAGES.passwordRequired)).toBeTruthy();
  });

  it('signs in with a username and password and stores the user', async () => {
    const fetchMock = mockFetch({ '/auth/login': [{ status: 200, body: fixtureLoginResponse }] });
    await renderSignIn();

    await fireEvent.changeText(screen.getByTestId('signin-username'), TEST_ACCOUNT.username);
    await fireEvent.changeText(screen.getByTestId('signin-password'), TEST_ACCOUNT.password);
    await fireEvent.press(screen.getByTestId('signin-submit'));

    await waitFor(() => expect(store.getState().auth.user?.id).toBe(fixtureUser.id));
    const request = fetchMock.mock.calls[0]?.[0] as Request;
    await expect(request.json()).resolves.toMatchObject(TEST_ACCOUNT);
  });

  it('has no built-in shortcut login', async () => {
    await renderSignIn();

    expect(screen.queryByText(/demo/i)).toBeNull();
  });

  it('opens the sign up screen', async () => {
    await renderSignIn();

    await fireEvent.press(screen.getByTestId('signin-to-signup'));

    expect(await screen.findByTestId('signup-submit')).toBeTruthy();
  });
});
