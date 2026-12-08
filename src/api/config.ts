/**
 * Public API settings. These are not secrets: anything compiled into the app
 * can be read from the APK (Session 4), so no keys or passwords live here.
 */

/** DummyJSON: login, current user, token refresh and (simulated) sign-up. */
export const AUTH_BASE_URL = 'https://dummyjson.com';

/** TheMealDB free test key "1" is part of the public URL. */
export const MEALDB_BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

/** Give up on a request after 10 s and show the timeout message. */
export const API_TIMEOUT_MS = 10_000;

/** How long a DummyJSON access token lasts. The app refreshes it when it expires. */
export const SESSION_LENGTH_MINUTES = 60;
