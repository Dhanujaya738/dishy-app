import { createAction } from '@reduxjs/toolkit';

import type { SignInRequest, SignUpRequest } from '../types';

/**
 * Saga actions express what the user wants to happen. Slice actions
 * (authSlice.ts) only record what did happen (Session 3).
 */
export const authSagaActions = {
  login: createAction<SignInRequest>('auth/saga/login'),
  signUp: createAction<SignUpRequest>('auth/saga/signUp'),
  restoreSession: createAction('auth/saga/restoreSession'),
  logout: createAction('auth/saga/logout'),
};
