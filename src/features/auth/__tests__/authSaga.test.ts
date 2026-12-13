import { waitFor } from '@testing-library/react-native';

import { dummyJsonApi } from '@/api/dummyJsonApi';
import { createAppStore as createStore } from '@/redux/store';
import { clearTokens, loadTokens, saveTokens } from '@/services/secureStorage';
import { storage } from '@/services/storage';

import {
  fixtureLoginResponse,
  fixtureTokens,
  fixtureUser,
  TEST_ACCOUNT,
} from '../../../../test/fixtures/auth';
import { mockFetch } from '../../../../test/mockFetch';
import { AUTH_ERRORS, AUTH_NOTICES } from '../constants';
import { authSagaActions } from '../saga/authSagaActions';
import { loadUser, saveUser } from '../utils/userStorage';

/**
 * Integration tests: the real store, reducers and sagas run together.
 * Only the network (fetch) is fake. We check outcomes, not each saga step.
 */
/** Every store a test creates, so its RTK Query timers can be stopped afterwards. */
const stores: Array<ReturnType<typeof createStore>> = [];
function createAppStore() {
  const store = createStore();
  stores.push(store);
  return store;
}

afterEach(() => {
  stores.splice(0).forEach(store => store.dispatch(dummyJsonApi.util.resetApiState()));
});

describe('auth sagas', () => {
  beforeEach(async () => {
    storage.clearAll();
    await clearTokens();
  });

  test('login saves tokens in the Keychain, the profile in MMKV, and signs in', async () => {
    mockFetch({ '/auth/login': { status: 200, body: fixtureLoginResponse } });
    const store = createAppStore();

    store.dispatch(authSagaActions.login(TEST_ACCOUNT));

    await waitFor(() => expect(store.getState().auth.token).toBe(fixtureTokens.accessToken));
    expect(store.getState().auth.user).toEqual(fixtureUser);
    await expect(loadTokens()).resolves.toEqual(fixtureTokens);
    expect(loadUser()).toEqual(fixtureUser);
  });

  test('a wrong password shows a plain-language error and saves nothing', async () => {
    mockFetch({ '/auth/login': { status: 400, body: { message: 'Invalid credentials' } } });
    const store = createAppStore();

    store.dispatch(authSagaActions.login({ username: 'emilys', password: 'wrong-pass' }));

    await waitFor(() => expect(store.getState().auth.error).toBe(AUTH_ERRORS.invalidCredentials));
    expect(store.getState().auth.token).toBeNull();
    expect(store.getState().auth.submitting).toBe(false);
    await expect(loadTokens()).resolves.toBeNull();
  });

  describe('restoring a session on app start', () => {
    beforeEach(async () => {
      await saveTokens(fixtureTokens);
      saveUser(fixtureUser);
    });

    test('with no saved session, shows the sign-in screen', async () => {
      storage.clearAll();
      mockFetch({});
      const store = createAppStore();

      store.dispatch(authSagaActions.restoreSession());

      await waitFor(() => expect(store.getState().auth.restoring).toBe(false));
      expect(store.getState().auth.token).toBeNull();
    });

    test('opens the app at once and checks the session in the background', async () => {
      // A slow network: the check takes a second to answer.
      globalThis.fetch = jest.fn(
        () =>
          new Promise<Response>(resolve =>
            setTimeout(
              () =>
                resolve(
                  new Response(JSON.stringify({ ...fixtureUser, firstName: 'Em' }), {
                    status: 200,
                    headers: { 'Content-Type': 'application/json' },
                  }),
                ),
              1000,
            ),
          ),
      ) as unknown as typeof fetch;
      const store = createAppStore();

      store.dispatch(authSagaActions.restoreSession());

      // Signed in with the saved profile long before the network answers...
      await waitFor(() => expect(store.getState().auth.token).toBe(fixtureTokens.accessToken), {
        timeout: 300,
      });
      expect(store.getState().auth.user?.firstName).toBe(fixtureUser.firstName);
      // ...then the fresh profile arrives.
      await waitFor(() => expect(store.getState().auth.user?.firstName).toBe('Em'), {
        timeout: 3000,
      });
    });

    test('a valid token signs the user straight in', async () => {
      mockFetch({ '/auth/me': { status: 200, body: { ...fixtureUser, firstName: 'Em' } } });
      const store = createAppStore();

      store.dispatch(authSagaActions.restoreSession());

      await waitFor(() => expect(store.getState().auth.token).toBe(fixtureTokens.accessToken));
      expect(store.getState().auth.user?.firstName).toBe('Em');
    });

    test('an expired token is refreshed and the new tokens are saved', async () => {
      const newTokens = { accessToken: 'access-token-2', refreshToken: 'refresh-token-2' };
      mockFetch({
        '/auth/me': { status: 401, body: { message: 'Token Expired!' } },
        '/auth/refresh': { status: 200, body: newTokens },
      });
      const store = createAppStore();

      store.dispatch(authSagaActions.restoreSession());

      await waitFor(() => expect(store.getState().auth.token).toBe(newTokens.accessToken));
      await expect(loadTokens()).resolves.toEqual(newTokens);
    });

    test('if the refresh also fails, signs out and explains why', async () => {
      mockFetch({
        '/auth/me': { status: 401, body: {} },
        '/auth/refresh': { status: 403, body: {} },
      });
      const store = createAppStore();

      store.dispatch(authSagaActions.restoreSession());

      await waitFor(() => expect(store.getState().auth.token).toBeNull());
      expect(store.getState().auth.notice?.message).toBe(AUTH_NOTICES.sessionExpired);
      await expect(loadTokens()).resolves.toBeNull();
    });

    test('offline, keeps the saved session so the app still opens', async () => {
      mockFetch({ '/auth/me': 'network-error' });
      const store = createAppStore();

      store.dispatch(authSagaActions.restoreSession());

      await waitFor(() => expect(store.getState().auth.restoring).toBe(false));
      expect(store.getState().auth.token).toBe(fixtureTokens.accessToken);
      expect(store.getState().auth.user).toEqual(fixtureUser);
    });
  });

  test('logout clears the Keychain and the saved profile', async () => {
    mockFetch({ '/auth/login': { status: 200, body: fixtureLoginResponse } });
    const store = createAppStore();
    store.dispatch(authSagaActions.login(TEST_ACCOUNT));
    await waitFor(() => expect(store.getState().auth.token).not.toBeNull());

    store.dispatch(authSagaActions.logout());

    await waitFor(() => expect(store.getState().auth.token).toBeNull());
    await expect(loadTokens()).resolves.toBeNull();
    expect(loadUser()).toBeNull();
  });

  test('sign-up shows a welcome notice and asks to sign in with an existing user', async () => {
    mockFetch({
      '/users/add': { status: 201, body: { id: 209, firstName: 'Nimal', username: 'nimal_p' } },
    });
    const store = createAppStore();

    store.dispatch(
      authSagaActions.signUp({
        firstName: 'Nimal',
        lastName: 'Perera',
        username: 'nimal_p',
        email: 'nimal@example.com',
        password: 'cooking123',
      }),
    );

    await waitFor(() => expect(store.getState().auth.notice?.tone).toBe('success'));
    expect(store.getState().auth.notice?.message).toBe(AUTH_NOTICES.signedUp('Nimal'));
    expect(store.getState().auth.token).toBeNull();
  });
});
