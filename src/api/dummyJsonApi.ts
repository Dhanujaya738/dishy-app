import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { retryOnNetworkError } from './retryOnNetworkError';
import { API_TIMEOUT_MS, AUTH_BASE_URL } from './config';

/**
 * RTK Query slice for DummyJSON (our auth server). Features add their own
 * endpoints with `injectEndpoints`, so this file never grows.
 *
 * The access token is attached here, and only here: TheMealDB gets its own
 * slice without it, so the token is never sent to a third-party API.
 */
export const dummyJsonApi = createApi({
  reducerPath: 'dummyJsonApi',
  baseQuery: retryOnNetworkError(
    fetchBaseQuery({
      baseUrl: AUTH_BASE_URL,
      timeout: API_TIMEOUT_MS,
      prepareHeaders: (headers, { getState }) => {
        const { auth } = getState() as { auth: { token: string | null } };
        // An endpoint may pass its own token (e.g. while restoring a session).
        if (auth.token && !headers.has('Authorization')) {
          headers.set('Authorization', `Bearer ${auth.token}`);
        }
        return headers;
      },
    }),
  ),
  endpoints: () => ({}),
});
