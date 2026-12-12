import { retry, type fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { isNetworkError, type ApiError } from './getErrorMessage';

/** How long to wait before the second try. Short: the user is watching a spinner. */
const RETRY_DELAY_MS = 600;

/**
 * Mobile networks drop for a moment all the time (tunnels, switching cell
 * towers, a stale connection). When a request fails because it couldn't
 * connect at all, try once more before showing "Can't reach the kitchen".
 * Server answers (400, 404, 500...) and timeouts are not retried: trying
 * again would not change them, and a timeout already made the user wait.
 */
export function retryOnNetworkError(baseQuery: ReturnType<typeof fetchBaseQuery>) {
  return retry(baseQuery, {
    retryCondition: (error, _args, { attempt }) =>
      attempt <= 1 && isNetworkError(error as ApiError),
    backoff: () => new Promise(resolve => setTimeout(resolve, RETRY_DELAY_MS)),
  });
}
