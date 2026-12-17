export type ApiErrorCode =
  | 'HTTP_ERROR'
  | 'NETWORK_ERROR'
  | 'TIMEOUT'
  | 'ABORTED'
  | 'INVALID_RESPONSE'
  | 'REQUEST_SERIALIZATION'
  | 'AUTH_STORAGE_ERROR';

export class ApiError extends Error {
  readonly status: number | null;
  readonly data: unknown;
  readonly code: ApiErrorCode;

  constructor(
    message: string,
    options: {
      status?: number | null;
      data?: unknown;
      code?: ApiErrorCode;
      cause?: unknown;
    } = {},
  ) {
    super(message);
    this.name = 'ApiError';
    this.status = options.status ?? null;
    this.data = options.data;
    this.code = options.code ?? 'HTTP_ERROR';

    if (options.cause !== undefined) {
      (this as Error & { cause?: unknown }).cause = options.cause;
    }
  }
}
