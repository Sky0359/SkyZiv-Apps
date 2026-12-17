import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

const ACCESS_TOKEN_KEY = 'access_token';
const REFRESH_TOKEN_KEY = 'refresh_token';

/**
 * Native: tokens are stored in the OS-backed secure store.
 * Web: tokens are memory-only. Persistent browser storage is intentionally
 * avoided because localStorage is readable by injected JavaScript.
 *
 * For persistent web sessions, the backend should issue Secure, HttpOnly,
 * SameSite cookies and expose a cookie-based session endpoint.
 */
let webAccessToken: string | null = null;
let webRefreshToken: string | null = null;

async function setNativeValue(key: string, value: string): Promise<void> {
  await SecureStore.setItemAsync(key, value);
}

export const tokenStorage = {
  async getToken(): Promise<string | null> {
    if (Platform.OS === 'web') return webAccessToken;
    return SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
  },

  async getRefreshToken(): Promise<string | null> {
    if (Platform.OS === 'web') return webRefreshToken;
    return SecureStore.getItemAsync(REFRESH_TOKEN_KEY);
  },

  async saveToken(token: string): Promise<void> {
    if (!token.trim()) throw new Error('Access token cannot be empty.');
    if (Platform.OS === 'web') {
      webAccessToken = token;
      return;
    }
    await setNativeValue(ACCESS_TOKEN_KEY, token);
  },

  async saveRefreshToken(token: string): Promise<void> {
    if (!token.trim()) throw new Error('Refresh token cannot be empty.');
    if (Platform.OS === 'web') {
      webRefreshToken = token;
      return;
    }
    await setNativeValue(REFRESH_TOKEN_KEY, token);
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

    // Persist both values; if either write fails, clear partial credentials.
    const results = await Promise.allSettled([
      setNativeValue(ACCESS_TOKEN_KEY, accessToken),
      setNativeValue(REFRESH_TOKEN_KEY, refreshToken),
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
