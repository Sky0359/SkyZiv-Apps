export type ClientApplication = 'PLAYER' | 'OWNER' | 'ADMIN';
export type ClientPlatform = 'Android' | 'iOS' | 'Web';

export interface ApiConfig {
  baseUrl: string;
  clientApplication: ClientApplication;
  clientVersion: string;
  clientPlatform: ClientPlatform;
  /** Read the current access token immediately before a request. */
  getAccessToken?: () => Promise<string | null>;
  /** Called once a protected API request receives HTTP 401. */
  onUnauthorized?: () => void | Promise<void>;
  /** Defaults to 15 seconds. */
  timeoutMs?: number;
}

let apiConfig: Readonly<ApiConfig> | null = null;

export function configureApi(config: ApiConfig): void {
  const baseUrl = config.baseUrl.trim().replace(/\/+$/, '');

  if (!baseUrl) {
    throw new Error(
      'Missing EXPO_PUBLIC_API_URL. Configure a valid API base URL before starting the app.',
    );
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(baseUrl);
  } catch {
    throw new Error(`Invalid API base URL: "${baseUrl}".`);
  }

  if (parsedUrl.protocol !== 'https:' && parsedUrl.protocol !== 'http:') {
    throw new Error('API base URL must use HTTP or HTTPS.');
  }

  if (parsedUrl.username || parsedUrl.password) {
    throw new Error('API base URL must not contain embedded credentials.');
  }

  const timeoutMs = config.timeoutMs ?? 15_000;
  if (!Number.isFinite(timeoutMs) || timeoutMs <= 0) {
    throw new Error('API timeoutMs must be a positive number.');
  }

  apiConfig = Object.freeze({
    ...config,
    baseUrl,
    timeoutMs,
  });
}

export function getApiConfig(): Readonly<ApiConfig> {
  if (!apiConfig) {
    throw new Error(
      'API is not configured. Call configureApi() with a valid base URL before making requests.',
    );
  }

  return apiConfig;
}
