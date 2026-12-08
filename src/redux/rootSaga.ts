import type { SagaIterator } from 'redux-saga';
import { all, fork } from 'redux-saga/effects';

import { authSaga } from '@/features/auth/saga/authSaga';

export function* rootSaga(): SagaIterator {
  yield all([fork(authSaga)]);
}
