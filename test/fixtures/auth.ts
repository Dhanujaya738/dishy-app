import type { AuthUser, LoginResponseDto } from '@/features/auth/types';

export const fixtureUser: AuthUser = {
  id: 1,
  username: 'emilys',
  email: 'emily.johnson@x.dummyjson.com',
  firstName: 'Emily',
  lastName: 'Johnson',
  image: 'https://dummyjson.com/icon/emilys/128',
};

export const fixtureTokens = {
  accessToken: 'access-token-1',
  refreshToken: 'refresh-token-1',
};

export const fixtureLoginResponse: LoginResponseDto = {
  ...fixtureUser,
  ...fixtureTokens,
};
