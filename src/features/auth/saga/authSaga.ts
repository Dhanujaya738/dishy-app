import type { SagaIterator } from 'redux-saga';
import { call, put, select, takeLatest } from 'redux-saga/effects';

import { dummyJsonApi } from '@/api/dummyJsonApi';
import { getErrorMessage, isAuthError, type ApiError } from '@/api/getErrorMessage';
import { dispatchThunk } from '@/redux/dispatchThunk';
import { clearTokens, loadTokens, saveTokens } from '@/services/secureStorage';

import { authApi } from '../api/auth.api';
import { selectAuthToken } from '../redux/authSelectors';
import { AUTH_ERRORS, AUTH_NOTICES } from '../constants';
import {
  authFailure,
  authRequest,
  loginSuccess,
  sessionUpdated,
  signedOut,
  signUpSuccess,
} from '../redux/authSlice';
import type { AddUserResponseDto, AuthSession, AuthTokens, AuthUser } from '../types';
import { clearUser, loadUser, saveUser } from '../utils/userStorage';
import { authSagaActions } from './authSagaActions';

/** What an RTK Query endpoint resolves to when a saga runs it. */
type EndpointResult<T> = { data?: T; error?: ApiError };

/** Sign in: call the API, keep the tokens in the Keychain and the profile in MMKV. */
export function* loginSaga(action: ReturnType<typeof authSagaActions.login>): SagaIterator {
  yield put(authRequest());
  try {
    const result: EndpointResult<AuthSession> = yield call(
      dispatchThunk,
      authApi.endpoints.login.initiate(action.payload),
    );
    if (!result.data) {
      // DummyJSON answers a wrong password with 400; say it in plain words.
      const message = isAuthError(result.error)
        ? AUTH_ERRORS.invalidCredentials
        : getErrorMessage(result.error);
      yield put(authFailure(message));
      return;
    }
    const { tokens, user } = result.data;
    yield call(saveTokens, tokens);
    yield call(saveUser, user);
    yield put(loginSuccess({ token: tokens.accessToken, user }));
  } catch {
    yield put(authFailure(getErrorMessage(undefined)));
  }
}

/** Simulated sign-up: DummyJSON confirms the account but does not keep it. */
export function* signUpSaga(action: ReturnType<typeof authSagaActions.signUp>): SagaIterator {
  yield put(authRequest());
  try {
    const result: EndpointResult<AddUserResponseDto> = yield call(
      dispatchThunk,
      authApi.endpoints.addUser.initiate(action.payload),
    );
    if (!result.data) {
      yield put(authFailure(getErrorMessage(result.error)));
      return;
    }
    yield put(
      signUpSuccess({ tone: 'success', message: AUTH_NOTICES.signedUp(result.data.firstName) }),
    );
  } catch {
    yield put(authFailure(getErrorMessage(undefined)));
  }
}

function* clearSession(): SagaIterator {
  yield call(clearTokens);
  yield call(clearUser);
  // Forget cached responses that belonged to this user.
  yield put(dummyJsonApi.util.resetApiState());
}

/**
 * Runs on app start. Opens the app at once with the saved session, then
 * checks it in the background: updates the profile if it's valid, refreshes
 * the token if it expired, keeps the session while offline, and signs out
 * (with a short explanation) only if the server rejects it.
 */
export function* restoreSessionSaga(): SagaIterator {
  try {
    const tokens: AuthTokens | null = yield call(loadTokens);
    const cachedUser: AuthUser | null = yield call(loadUser);
    if (!tokens || !cachedUser) {
      yield call(clearSession);
      yield put(signedOut());
      return;
    }

    // Open the app straight away with the saved session. The check below
    // runs in the background, so a slow mobile network (the first request
    // after the phone has been idle can stall for many seconds) never keeps
    // the user staring at the splash screen.
    yield put(loginSuccess({ token: tokens.accessToken, user: cachedUser }));

    const me: EndpointResult<AuthUser> = yield call(
      dispatchThunk,
      authApi.endpoints.getMe.initiate(tokens.accessToken, {
        subscribe: false,
        forceRefetch: true,
      }),
    );
    if (me.data) {
      yield call(saveUser, me.data);
      yield put(sessionUpdated({ user: me.data }));
      return;
    }

    if (!isAuthError(me.error)) {
      // Offline or server down: keep the saved session.
      return;
    }

    // The access token expired: try once to get a new one.
    const refreshed: EndpointResult<AuthTokens> = yield call(
      dispatchThunk,
      authApi.endpoints.refreshSession.initiate(tokens.refreshToken),
    );
    if (refreshed.data) {
      yield call(saveTokens, refreshed.data);
      yield put(sessionUpdated({ token: refreshed.data.accessToken }));
      return;
    }

    // The server really rejected the session: sign out and say why, unless
    // the user already logged out or into another account meanwhile.
    const current: string | null = yield select(selectAuthToken);
    if (current !== tokens.accessToken) {
      return;
    }
    yield call(clearSession);
    yield put(signedOut({ tone: 'info', message: AUTH_NOTICES.sessionExpired }));
  } catch {
    yield put(signedOut());
  }
}

export function* logoutSaga(): SagaIterator {
  try {
    yield call(clearSession);
  } finally {
    // Even if storage fails, the user must end up signed out.
    yield put(signedOut());
  }
}

export function* authSaga(): SagaIterator {
  yield takeLatest(authSagaActions.login.type, loginSaga);
  yield takeLatest(authSagaActions.signUp.type, signUpSaga);
  yield takeLatest(authSagaActions.restoreSession.type, restoreSessionSaga);
  yield takeLatest(authSagaActions.logout.type, logoutSaga);
}
