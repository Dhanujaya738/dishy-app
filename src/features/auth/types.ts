import type { AuthTokens } from '@/services/secureStorage';

export type { AuthTokens };

/** The signed-in person, as the app uses it. Not secret, so it is kept in MMKV. */
export type AuthUser = {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
};

export type AuthSession = {
  user: AuthUser;
  tokens: AuthTokens;
};

export type SignInRequest = {
  username: string;
  password: string;
};

export type SignUpRequest = {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  password: string;
};

/** Raw DummyJSON user fields we read (/auth/login and /auth/me return more). */
export type UserDto = {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image?: string;
};

export type LoginResponseDto = UserDto & AuthTokens;

export type RefreshResponseDto = AuthTokens;

export type AddUserResponseDto = { id: number; firstName: string; username: string };

/** Banner shown on the sign-in screen (after sign-up, or when a session expires). */
export type AuthNotice = {
  tone: 'success' | 'info';
  message: string;
};
