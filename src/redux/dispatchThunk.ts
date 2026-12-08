import type { ThunkAction, UnknownAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';
import type { SagaIterator } from 'redux-saga';

/**
 * Lets a saga run an RTK Query endpoint and wait for its result (Session 4).
 * `put` dispatches the thunk and hands back its promise; `call` waits for it.
 * The saga then resumes with `{ data }` or `{ error }`.
 */
export function* dispatchThunk<Result>(
  thunk: ThunkAction<PromiseLike<Result>, unknown, unknown, UnknownAction>,
): SagaIterator<Result> {
  const pending: PromiseLike<Result> = yield put(thunk as unknown as UnknownAction);
  const result: Result = yield call(() => pending);
  return result;
}
