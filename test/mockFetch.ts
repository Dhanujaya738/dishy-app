/**
 * Replaces global fetch with a fake server: each test lists the responses it
 * wants, by URL path. Tests stay offline, fast and deterministic (Session 5).
 */
type FakeResponse = { status: number; body?: unknown } | 'network-error';

export function mockFetch(routes: Record<string, FakeResponse | FakeResponse[]>) {
  const queues = new Map(
    Object.entries(routes).map(([path, response]) => [
      path,
      Array.isArray(response) ? [...response] : [response],
    ]),
  );

  const fetchMock = jest.fn(async (input: RequestInfo | URL) => {
    const url = typeof input === 'string' ? input : 'url' in input ? input.url : input.toString();
    const path = new URL(url).pathname;
    const queue = queues.get(path);
    // Repeat the last response if a route is called more often than listed.
    const response = queue && queue.length > 1 ? queue.shift() : queue?.[0];
    if (!response) {
      throw new Error(`mockFetch: no response for ${path}`);
    }
    if (response === 'network-error') {
      throw new TypeError('Network request failed');
    }
    return new Response(JSON.stringify(response.body ?? {}), {
      status: response.status,
      headers: { 'Content-Type': 'application/json' },
    });
  });

  globalThis.fetch = fetchMock as unknown as typeof fetch;
  return fetchMock;
}
