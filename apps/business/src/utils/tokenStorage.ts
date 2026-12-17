import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

const ACCESS_TOKEN_KEY = 'owner_access_token';
const REFRESH_TOKEN_KEY = 'owner_refresh_token';

let webAccessToken: string | null = null;
let webRefreshToken: string | null = null;

/**
 * Native credentials use OS-backed secure storage.
 * Web credentials remain in memory until the API backend supports
 * Secure + HttpOnly + SameSite cookie sessions.
 */
export const tokenStorage = {
  async getToken(): Promise<string | null> {
    return Platform.OS === 'web'
      ? webAccessToken
      : SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
  },

  async saveTokens(accessToken: string, refreshToken: string): Promise<void> {
    if (!accessToken.trim() || !refreshToken.trim()) {
      throw new Error('Both access and refresh tokens are required.');
    }

    if (Platform.OS === 'web') {
      webAccessToken = accessToken;
      webRefreshToken = refreshToken;
      return;
    }

    const results = await Promise.allSettled([
      SecureStore.setItemAsync(ACCESS_TOKEN_KEY, accessToken),
      SecureStore.setItemAsync(REFRESH_TOKEN_KEY, refreshToken),
    ]);

    const failedWrite = results.find(
      (result): result is PromiseRejectedResult => result.status === 'rejected',
    );

    if (failedWrite) {
      await this.removeTokens();
      throw failedWrite.reason;
    }
  },

  async removeTokens(): Promise<void> {
    if (Platform.OS === 'web') {
      webAccessToken = null;
      webRefreshToken = null;
      return;
    }

    await Promise.all([
      SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY),
      SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY),
    ]);
  },
};
