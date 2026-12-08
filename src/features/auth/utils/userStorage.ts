import { readJson, removeKey, StorageKeys, writeJson } from '@/services/storage';

import type { AuthUser, UserDto } from '../types';

/** Keeps only the fields the app uses, with safe defaults. */
export function toAuthUser(dto: UserDto): AuthUser {
  return {
    id: dto.id,
    username: dto.username,
    email: dto.email,
    firstName: dto.firstName,
    lastName: dto.lastName,
    image: dto.image ?? '',
  };
}

export function isAuthUser(value: unknown): value is AuthUser {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const user = value as Record<string, unknown>;
  return (
    typeof user.id === 'number' &&
    typeof user.username === 'string' &&
    typeof user.email === 'string' &&
    typeof user.firstName === 'string' &&
    typeof user.lastName === 'string' &&
    typeof user.image === 'string'
  );
}

/** The profile goes to MMKV (not secret, needed instantly on start); tokens go to the Keychain. */
export function saveUser(user: AuthUser): void {
  writeJson(StorageKeys.USER, user);
}

export function loadUser(): AuthUser | null {
  return readJson(StorageKeys.USER, isAuthUser);
}

export function clearUser(): void {
  removeKey(StorageKeys.USER);
}
