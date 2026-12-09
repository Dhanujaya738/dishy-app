import { API_ERRORS } from '../constants';
import { getErrorMessage, isAuthError, isNetworkError, type ApiError } from '../getErrorMessage';

describe('getErrorMessage', () => {
  test.each<[string, ApiError, string]>([
    [
      'no connection',
      { status: 'FETCH_ERROR', error: 'Network request failed' },
      API_ERRORS.network,
    ],
    ['timeout', { status: 'TIMEOUT_ERROR', error: 'Aborted' }, API_ERRORS.timeout],
    [
      'bad JSON',
      { status: 'PARSING_ERROR', originalStatus: 200, data: '<html>', error: 'x' },
      API_ERRORS.generic,
    ],
    ['server crash', { status: 503, data: null }, API_ERRORS.server],
    [
      '4xx with a message',
      { status: 400, data: { message: 'Username is taken' } },
      'Username is taken',
    ],
    ['4xx with an empty message', { status: 404, data: { message: '   ' } }, API_ERRORS.generic],
    ['4xx without a body', { status: 404, data: undefined }, API_ERRORS.generic],
    ['a thrown JS error', { name: 'TypeError', message: 'x is undefined' }, API_ERRORS.generic],
    ['nothing at all', undefined, API_ERRORS.generic],
  ])('%s', (_case, error, expected) => {
    expect(getErrorMessage(error)).toBe(expected);
  });
});

describe('isAuthError', () => {
  test('is true for rejected credentials or tokens', () => {
    expect(isAuthError({ status: 400, data: {} })).toBe(true);
    expect(isAuthError({ status: 401, data: {} })).toBe(true);
  });

  test('is false for network and server problems', () => {
    expect(isAuthError({ status: 'FETCH_ERROR', error: 'offline' })).toBe(false);
    expect(isAuthError({ status: 500, data: {} })).toBe(false);
  });
});

describe('isNetworkError', () => {
  it('is true only when the server could not be reached', () => {
    expect(isNetworkError({ status: 'FETCH_ERROR', error: 'Network request failed' })).toBe(true);
    expect(isNetworkError({ status: 'TIMEOUT_ERROR', error: 'Aborted' })).toBe(false);
    expect(isNetworkError({ status: 500, data: null })).toBe(false);
    expect(isNetworkError(undefined)).toBe(false);
  });
});
