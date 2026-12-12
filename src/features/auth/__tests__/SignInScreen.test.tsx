import React from 'react';
import { fireEvent, screen, waitFor } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';

import { dummyJsonApi } from '@/api/dummyJsonApi';
import { AuthStack } from '@/navigation/AuthStack';
import { createAppStore, type AppStore } from '@/redux/store';

import { fixtureLoginResponse, fixtureUser } from '../../../../test/fixtures/auth';
import { mockFetch } from '../../../../test/mockFetch';
import { renderWithProviders } from '../../../../test/renderWithProviders';
import { DEMO_ACCOUNT, VALIDATION_MESSAGES } from '../constants';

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

  it('signs in with the demo account without typing its password into the form', async () => {
    mockFetch({ '/auth/login': [{ status: 200, body: fixtureLoginResponse }] });
    await renderSignIn();

    await fireEvent.press(screen.getByTestId('signin-demo'));

    expect(screen.getByTestId('signin-username').props.value).toBe(DEMO_ACCOUNT.username);
    // An empty password field means Android has nothing to offer to save.
    expect(screen.getByTestId('signin-password').props.value).toBe('');
    await waitFor(() => expect(store.getState().auth.user?.id).toBe(fixtureUser.id));
  });

  it('opens the sign up screen', async () => {
    await renderSignIn();

    await fireEvent.press(screen.getByTestId('signin-to-signup'));

    expect(await screen.findByTestId('signup-submit')).toBeTruthy();
  });
});
