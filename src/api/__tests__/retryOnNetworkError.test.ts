import type { BaseQueryApi, FetchBaseQueryError } from '@reduxjs/toolkit/query';
import type { fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { retryOnNetworkError } from '../retryOnNetworkError';

type BaseQuery = ReturnType<typeof fetchBaseQuery>;

const api = {
  signal: new AbortController().signal,
  abort: () => undefined,
  dispatch: () => undefined,
  getState: () => ({}),
  extra: undefined,
  endpoint: 'test',
  type: 'query',
} as unknown as BaseQueryApi;

/** A fake base query that gives the listed results in turn. */
function fakeBaseQuery(results: Array<{ error: FetchBaseQueryError } | { data: unknown }>) {
  const queue = [...results];
  return jest.fn(
    async () => queue.shift() ?? { data: 'unexpected extra call' },
  ) as unknown as BaseQuery & jest.Mock;
}

const ok = { data: { ok: true } };

describe('retryOnNetworkError', () => {
  it('tries again on a fresh connection when the first try timed out', async () => {
    const base = fakeBaseQuery([{ error: { status: 'TIMEOUT_ERROR', error: 'timed out' } }, ok]);

    const result = await retryOnNetworkError(base)('/auth/login', api, {});

    expect(result).toEqual(ok);
    expect(base).toHaveBeenCalledTimes(2);
  });

  it('tries again when the first try could not connect', async () => {
    const base = fakeBaseQuery([{ error: { status: 'FETCH_ERROR', error: 'offline' } }, ok]);

    expect(await retryOnNetworkError(base)('/x', api, {})).toEqual(ok);
    expect(base).toHaveBeenCalledTimes(2);
  });

  it('gives up after the second failed try', async () => {
    const offline = { error: { status: 'FETCH_ERROR', error: 'offline' } as FetchBaseQueryError };
    const base = fakeBaseQuery([offline, offline, ok]);

    const result = await retryOnNetworkError(base)('/x', api, {});

    expect(result).toEqual(offline);
    expect(base).toHaveBeenCalledTimes(2);
  });

  it('does not retry a real answer from the server, like wrong credentials', async () => {
    const wrong = { error: { status: 400, data: { message: 'Invalid credentials' } } };
    const base = fakeBaseQuery([wrong, ok]);

    expect(await retryOnNetworkError(base)('/auth/login', api, {})).toEqual(wrong);
    expect(base).toHaveBeenCalledTimes(1);
  });
});
