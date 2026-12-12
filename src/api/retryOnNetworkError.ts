import { retry, type fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { isNetworkError, isTimeoutError, type ApiError } from './getErrorMessage';

/** How long to wait before the second try. Short: the user is watching a spinner. */
const RETRY_DELAY_MS = 600;

/**
 * Mobile networks drop for a moment all the time (tunnels, switching cell
 * towers). They also silently close connections that sit idle for a few
 * minutes, and Android then tries to reuse the dead one: the request just
 * hangs until it times out. That made the first sign-in after logging out
 * fail with "Can't reach the kitchen" while the second one worked.
 *
 * So when a request couldn't connect or timed out, try once more on a
 * fresh connection before showing an error. Server answers (400, 404,
 * 500...) are not retried: trying again would not change them.
 */
export function retryOnNetworkError(baseQuery: ReturnType<typeof fetchBaseQuery>) {
  return retry(baseQuery, {
    retryCondition: (error, _args, { attempt }) =>
      attempt <= 1 && (isNetworkError(error as ApiError) || isTimeoutError(error as ApiError)),
    backoff: () => new Promise(resolve => setTimeout(resolve, RETRY_DELAY_MS)),
  });
}
