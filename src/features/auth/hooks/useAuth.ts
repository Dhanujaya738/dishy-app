import { useCallback } from 'react';

import { useAppDispatch, useAppSelector } from '@/redux/hooks';

import { clearAuthError, clearAuthMessages } from '../redux/authSlice';
import { selectAuth } from '../redux/authSelectors';
import { authSagaActions } from '../saga/authSagaActions';
import type { SignInRequest, SignUpRequest } from '../types';

/** Everything a screen needs about auth, without knowing about Redux or sagas. */
export function useAuth() {
  const dispatch = useAppDispatch();
  const auth = useAppSelector(selectAuth);

  const login = useCallback(
    (credentials: SignInRequest) => dispatch(authSagaActions.login(credentials)),
    [dispatch],
  );
  const signUp = useCallback(
    (details: SignUpRequest) => dispatch(authSagaActions.signUp(details)),
    [dispatch],
  );
  const restoreSession = useCallback(() => dispatch(authSagaActions.restoreSession()), [dispatch]);
  const logout = useCallback(() => dispatch(authSagaActions.logout()), [dispatch]);
  const clearMessages = useCallback(() => dispatch(clearAuthMessages()), [dispatch]);
  const clearError = useCallback(() => dispatch(clearAuthError()), [dispatch]);

  return {
    user: auth.user,
    isAuthenticated: auth.token !== null,
    restoring: auth.restoring,
    submitting: auth.submitting,
    error: auth.error,
    notice: auth.notice,
    login,
    signUp,
    restoreSession,
    logout,
    clearMessages,
    clearError,
  };
}
