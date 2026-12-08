import { dummyJsonApi } from '@/api/dummyJsonApi';
import { SESSION_LENGTH_MINUTES } from '@/api/config';

import type {
  AddUserResponseDto,
  AuthSession,
  AuthTokens,
  AuthUser,
  LoginResponseDto,
  RefreshResponseDto,
  SignInRequest,
  SignUpRequest,
  UserDto,
} from '../types';
import { toAuthUser } from '../utils/userStorage';

/**
 * DummyJSON auth endpoints. Sagas call these (see authSaga.ts) because each
 * one is part of a longer flow: save tokens, save the profile, update state.
 */
export const authApi = dummyJsonApi.injectEndpoints({
  endpoints: build => ({
    login: build.mutation<AuthSession, SignInRequest>({
      query: credentials => ({
        url: '/auth/login',
        method: 'POST',
        body: { ...credentials, expiresInMins: SESSION_LENGTH_MINUTES },
      }),
      transformResponse: ({ accessToken, refreshToken, ...user }: LoginResponseDto) => ({
        tokens: { accessToken, refreshToken },
        user: toAuthUser(user),
      }),
    }),

    /** Checks a saved token is still valid. The token is passed in because it isn't in state yet. */
    getMe: build.query<AuthUser, string>({
      query: accessToken => ({
        url: '/auth/me',
        headers: { Authorization: `Bearer ${accessToken}` },
      }),
      transformResponse: (user: UserDto) => toAuthUser(user),
    }),

    refreshSession: build.mutation<AuthTokens, string>({
      query: refreshToken => ({
        url: '/auth/refresh',
        method: 'POST',
        body: { refreshToken, expiresInMins: SESSION_LENGTH_MINUTES },
      }),
      transformResponse: ({ accessToken, refreshToken }: RefreshResponseDto) => ({
        accessToken,
        refreshToken,
      }),
    }),

    /** Simulated sign-up: DummyJSON returns the new user but does not store it. */
    addUser: build.mutation<AddUserResponseDto, SignUpRequest>({
      query: body => ({ url: '/users/add', method: 'POST', body }),
    }),
  }),
});
