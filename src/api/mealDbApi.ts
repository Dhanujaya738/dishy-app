import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { retryOnNetworkError } from './retryOnNetworkError';
import { API_TIMEOUT_MS, MEALDB_BASE_URL } from './config';

/**
 * RTK Query slice for TheMealDB (public recipe data). It has no auth header
 * on purpose: our DummyJSON token must never leave for a third-party server.
 * Recipes don't change often, so results stay cached for 10 minutes.
 */
export const mealDbApi = createApi({
  reducerPath: 'mealDbApi',
  baseQuery: retryOnNetworkError(
    fetchBaseQuery({ baseUrl: MEALDB_BASE_URL, timeout: API_TIMEOUT_MS }),
  ),
  keepUnusedDataFor: 600,
  endpoints: () => ({}),
});
