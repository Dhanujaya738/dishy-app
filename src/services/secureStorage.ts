import * as Keychain from 'react-native-keychain';

/**
 * Encrypted storage for secrets, backed by iOS Keychain / Android Keystore.
 * Auth tokens grant access to the account, so they never go in MMKV or
 * AsyncStorage (assignment rule, Session 4).
 */

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};

const TOKENS_SERVICE = 'com.dishy.app.auth';
const TOKENS_USERNAME = 'dishy-session';

function isAuthTokens(value: unknown): value is AuthTokens {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const { accessToken, refreshToken } = value as Record<string, unknown>;
  return typeof accessToken === 'string' && typeof refreshToken === 'string';
}

export async function saveTokens(tokens: AuthTokens): Promise<void> {
  await Keychain.setGenericPassword(TOKENS_USERNAME, JSON.stringify(tokens), {
    service: TOKENS_SERVICE,
    accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
  });
}

/** Returns the saved tokens, or null if there are none or they are unreadable. */
export async function loadTokens(): Promise<AuthTokens | null> {
  const credentials = await Keychain.getGenericPassword({ service: TOKENS_SERVICE });
  if (!credentials) {
    return null;
  }
  try {
    const parsed: unknown = JSON.parse(credentials.password);
    return isAuthTokens(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export async function clearTokens(): Promise<void> {
  await Keychain.resetGenericPassword({ service: TOKENS_SERVICE });
}
