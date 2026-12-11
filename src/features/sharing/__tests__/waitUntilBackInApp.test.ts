import { AppState, type AppStateStatus } from 'react-native';

import { waitUntilBackInApp } from '../hooks/useShareRecipe';

let onChange: (state: AppStateStatus) => void;
const remove = jest.fn();

beforeEach(() => {
  jest.useFakeTimers();
  remove.mockClear();
  jest.spyOn(AppState, 'addEventListener').mockImplementation((_type, handler) => {
    onChange = handler as typeof onChange;
    return { remove };
  });
});

afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});

describe('waitUntilBackInApp', () => {
  it('waits while the share menu is open, and resolves once the user is back', async () => {
    const done = jest.fn();
    waitUntilBackInApp().then(done);

    onChange('background');
    jest.advanceTimersByTime(10_000);
    await Promise.resolve();
    expect(done).not.toHaveBeenCalled();

    onChange('active');
    await Promise.resolve();
    expect(done).toHaveBeenCalled();
    expect(remove).toHaveBeenCalled();
  });

  it("doesn't wait forever if the share menu never took over the screen", async () => {
    const done = jest.fn();
    waitUntilBackInApp().then(done);

    jest.advanceTimersByTime(1000);
    await Promise.resolve();

    expect(done).toHaveBeenCalled();
    expect(remove).toHaveBeenCalled();
  });
});
