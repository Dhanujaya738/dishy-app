import type { SerializedError } from '@reduxjs/toolkit';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';

import { API_ERRORS } from './constants';

export type ApiError = FetchBaseQueryError | SerializedError | undefined;

function isFetchBaseQueryError(error: ApiError): error is FetchBaseQueryError {
  return typeof error === 'object' && error !== null && 'status' in error;
}

/** Reads `{ message: string }` from an error body, if the server sent one. */
function serverMessage(data: unknown): string | undefined {
  if (typeof data === 'object' && data !== null && 'message' in data) {
    const { message } = data as { message: unknown };
    if (typeof message === 'string' && message.trim().length > 0) {
      return message;
    }
  }
  return undefined;
}

/** HTTP status of an RTK Query error, or undefined for network/timeout/unknown errors. */
export function getErrorStatus(error: ApiError): number | undefined {
  return isFetchBaseQueryError(error) && typeof error.status === 'number'
    ? error.status
    : undefined;
}

/** True when the phone couldn't reach the server at all (offline, DNS, airplane mode). */
export function isNetworkError(error: ApiError): boolean {
  return isFetchBaseQueryError(error) && error.status === 'FETCH_ERROR';
}

/** True when the server didn't answer in time (API_TIMEOUT_MS). */
export function isTimeoutError(error: ApiError): boolean {
  return isFetchBaseQueryError(error) && error.status === 'TIMEOUT_ERROR';
}

/** True when the server rejected our credentials or token. */
export function isAuthError(error: ApiError): boolean {
  const status = getErrorStatus(error);
  return status === 400 || status === 401 || status === 403;
}

/**
 * Turns any RTK Query error into a sentence a person can act on.
 * The UI never shows raw status codes or stack traces.
 */
export function getErrorMessage(error: ApiError): string {
  if (!isFetchBaseQueryError(error)) {
    return API_ERRORS.generic;
  }
  switch (error.status) {
    case 'FETCH_ERROR':
      return API_ERRORS.network;
    case 'TIMEOUT_ERROR':
      return API_ERRORS.timeout;
    case 'PARSING_ERROR':
    case 'CUSTOM_ERROR':
      return API_ERRORS.generic;
    default:
      if (error.status >= 500) {
        return API_ERRORS.server;
      }
      return serverMessage(error.data) ?? API_ERRORS.generic;
  }
}
