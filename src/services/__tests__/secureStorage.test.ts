import * as Keychain from 'react-native-keychain';

import { clearTokens, loadTokens, saveTokens } from '../secureStorage';

const tokens = { accessToken: 'access-123', refreshToken: 'refresh-456' };

describe('secureStorage', () => {
  beforeEach(async () => {
    await clearTokens();
    jest.clearAllMocks();
  });

  test('saves tokens in the Keychain, readable only while the phone is unlocked', async () => {
    await saveTokens(tokens);

    expect(Keychain.setGenericPassword).toHaveBeenCalledWith(
      expect.any(String),
      JSON.stringify(tokens),
      expect.objectContaining({
        accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
      }),
    );
    await expect(loadTokens()).resolves.toEqual(tokens);
  });

  test('returns null when nothing was saved', async () => {
    await expect(loadTokens()).resolves.toBeNull();
  });

  test('returns null for unreadable or incomplete data', async () => {
    jest.mocked(Keychain.getGenericPassword).mockResolvedValueOnce({
      username: 'dishy-session',
      password: '{"accessToken":"only-one"}',
      service: 'com.dishy.app.auth',
      storage: 'mock',
    } as unknown as Keychain.UserCredentials);

    await expect(loadTokens()).resolves.toBeNull();
  });

  test('clearTokens removes the session', async () => {
    await saveTokens(tokens);
    await clearTokens();
    await expect(loadTokens()).resolves.toBeNull();
  });
});
