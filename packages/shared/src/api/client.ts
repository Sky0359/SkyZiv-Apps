import { getApiConfig } from './config';
import { ApiError } from './ApiError';

export interface ApiRequestOptions {
  headers?: Record<string, string>;
  body?: unknown;
  signal?: AbortSignal;
  /** Override the configured timeout for this request. */
  timeoutMs?: number;
  /** Set false for public endpoints such as OTP send/verify. */
  authenticated?: boolean;
}

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

function isFormData(value: unknown): value is FormData {
  return typeof FormData !== 'undefined' && value instanceof FormData;
}

function getErrorMessage(data: unknown, fallback: string): string {
  if (typeof data === 'string' && data.trim()) return data;
  if (typeof data === 'object' && data !== null) {
    const record = data as Record<string, unknown>;
    for (const key of ['message', 'detail', 'title', 'error']) {
      if (typeof record[key] === 'string' && record[key]) {
        return record[key] as string;
      }
    }
  }
  return fallback;
}

async function parseResponse(response: Response): Promise<unknown> {
  if (response.status === 204) return null;

  const text = await response.text();
  if (!text) return null;

  const contentType = response.headers.get('content-type') ?? '';
  if (contentType.includes('application/json')) {
    try {
      return JSON.parse(text) as unknown;
    } catch (cause) {
      throw new ApiError('The server returned malformed JSON.', {
        status: response.status,
        code: 'INVALID_RESPONSE',
        cause,
      });
    }
  }

  // Some APIs omit the JSON content-type header. Parse JSON when possible.
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return text;
  }
}

async function request<T>(
  endpoint: string,
  method: HttpMethod,
  options: ApiRequestOptions = {},
): Promise<T> {
  const config = getApiConfig();
  const path = endpoint.replace(/^\/+/, '');
  const url = `${config.baseUrl}/${path}`;
  const timeoutMs = options.timeoutMs ?? config.timeoutMs ?? 15_000;

  if (!Number.isFinite(timeoutMs) || timeoutMs <= 0) {
    throw new Error('Request timeout must be a positive number.');
  }

  if (options.signal?.aborted) {
    throw new ApiError('The request was cancelled.', { code: 'ABORTED' });
  }

  const controller = new AbortController();
  let timedOut = false;

  const abortFromCaller = () => controller.abort();
  options.signal?.addEventListener('abort', abortFromCaller, { once: true });

  const timeout = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);

  try {
    const headers: Record<string, string> = {
      Accept: 'application/json',
      'X-Client-Application': config.clientApplication,
      'X-Client-Version': config.clientVersion,
      'X-Client-Platform': config.clientPlatform,
      ...options.headers,
    };

    if (options.authenticated !== false) {
      let token: string | null | undefined;
      try {
        token = await config.getAccessToken?.();
      } catch (cause) {
        throw new ApiError('Unable to read the current authentication session.', {
          code: 'AUTH_STORAGE_ERROR',
          cause,
        });
      }
      if (token) headers.Authorization = `Bearer ${token}`;
    }

    let body: BodyInit | undefined;
    if (options.body !== undefined) {
      if (isFormData(options.body)) {
        body = options.body;
      } else {
        headers['Content-Type'] = headers['Content-Type'] ?? 'application/json';
        try {
          body = JSON.stringify(options.body);
        } catch (cause) {
          throw new ApiError('Request body could not be serialized.', {
            code: 'REQUEST_SERIALIZATION',
            cause,
          });
        }
      }
    }

    const response = await fetch(url, {
      method,
      headers,
      body,
      signal: controller.signal,
    });

    const data = await parseResponse(response);

    if (!response.ok) {
      if (response.status === 401 && options.authenticated !== false) {
        try {
          await config.onUnauthorized?.();
        } catch {
          // Session cleanup must not hide the original unauthorized response.
        }
      }
      throw new ApiError(
        getErrorMessage(data, `Request failed with status ${response.status}.`),
        { status: response.status, data, code: 'HTTP_ERROR' },
      );
    }

    return data as T;
  } catch (error) {
    if (error instanceof ApiError) throw error;

    if (timedOut) {
      throw new ApiError(`Request timed out after ${timeoutMs} ms.`, {
        code: 'TIMEOUT',
        cause: error,
      });
    }

    if (options.signal?.aborted) {
      throw new ApiError('The request was cancelled.', {
        code: 'ABORTED',
        cause: error,
      });
    }

    if (controller.signal.aborted) {
      throw new ApiError('The request was cancelled.', {
        code: 'ABORTED',
        cause: error,
      });
    }

    throw new ApiError('Unable to reach the server. Check your connection and try again.', {
      code: 'NETWORK_ERROR',
      cause: error,
    });
  } finally {
    clearTimeout(timeout);
    options.signal?.removeEventListener('abort', abortFromCaller);
  }
}

export const apiClient = {
  get: <T>(endpoint: string, options?: ApiRequestOptions) =>
    request<T>(endpoint, 'GET', options),

  post: <T>(endpoint: string, body?: unknown, options?: ApiRequestOptions) =>
    request<T>(endpoint, 'POST', { ...options, body }),

  put: <T>(endpoint: string, body?: unknown, options?: ApiRequestOptions) =>
    request<T>(endpoint, 'PUT', { ...options, body }),

  patch: <T>(endpoint: string, body?: unknown, options?: ApiRequestOptions) =>
    request<T>(endpoint, 'PATCH', { ...options, body }),

  delete: <T>(endpoint: string, options?: ApiRequestOptions) =>
    request<T>(endpoint, 'DELETE', options),
};
