import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { AuthNotice, AuthUser } from '../types';

export type AuthState = {
  /** Access token in memory only while the app runs. The saved copy lives in the Keychain. */
  token: string | null;
  user: AuthUser | null;
  /** True on app start until we know whether a saved session exists. */
  restoring: boolean;
  /** A sign-in or sign-up request is in flight. */
  submitting: boolean;
  error: string | null;
  notice: AuthNotice | null;
};

export const initialAuthState: AuthState = {
  token: null,
  user: null,
  restoring: true,
  submitting: false,
  error: null,
  notice: null,
};

/**
 * Reducers only describe how state changes. The async work (API calls,
 * Keychain, MMKV) happens in authSaga.ts.
 */
const authSlice = createSlice({
  name: 'auth',
  initialState: initialAuthState,
  reducers: {
    authRequest(state) {
      state.submitting = true;
      state.error = null;
    },
    authFailure(state, action: PayloadAction<string>) {
      state.submitting = false;
      state.error = action.payload;
    },
    loginSuccess(state, action: PayloadAction<{ token: string; user: AuthUser }>) {
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.restoring = false;
      state.submitting = false;
      state.error = null;
      state.notice = null;
    },
    /**
     * The background check after a restore came back: a fresher profile
     * and/or a refreshed token. Nothing else about the session changes.
     */
    sessionUpdated(state, action: PayloadAction<{ token?: string; user?: AuthUser }>) {
      if (state.token === null) {
        return; // Signed out in the meantime: don't bring the session back.
      }
      state.token = action.payload.token ?? state.token;
      state.user = action.payload.user ?? state.user;
    },
    signUpSuccess(state, action: PayloadAction<AuthNotice>) {
      state.submitting = false;
      state.error = null;
      state.notice = action.payload;
    },
    /** Restore finished without a usable session. An optional notice explains why. */
    signedOut(state, action: PayloadAction<AuthNotice | undefined>) {
      state.token = null;
      state.user = null;
      state.restoring = false;
      state.submitting = false;
      state.error = null;
      state.notice = action.payload ?? null;
    },
    clearAuthMessages(state) {
      state.error = null;
      state.notice = null;
    },
    /** Clears only the error, e.g. leaving Sign up must not wipe a success notice meant for Sign in. */
    clearAuthError(state) {
      state.error = null;
    },
  },
});

export const {
  authRequest,
  authFailure,
  loginSuccess,
  sessionUpdated,
  signUpSuccess,
  signedOut,
  clearAuthMessages,
  clearAuthError,
} = authSlice.actions;

export const authReducer = authSlice.reducer;
