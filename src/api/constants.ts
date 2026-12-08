/**
 * Friendly messages for API failures. Kept in one place so the wording is
 * consistent and easy to change (Session 3).
 */
export const API_ERRORS = {
  network: "Can't reach the kitchen. Check your internet connection and try again.",
  timeout: 'This is taking longer than usual. Please try again.',
  server: 'The server had a problem. Please try again in a moment.',
  generic: 'Something went wrong. Please try again.',
} as const;
