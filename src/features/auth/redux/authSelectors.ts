import type { RootState } from '@/redux/store';

export const selectAuth = (state: RootState) => state.auth;
export const selectIsAuthenticated = (state: RootState) => state.auth.token !== null;
export const selectCurrentUser = (state: RootState) => state.auth.user;
export const selectIsRestoring = (state: RootState) => state.auth.restoring;
export const selectAuthToken = (state: RootState) => state.auth.token;
