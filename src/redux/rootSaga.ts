import type { SagaIterator } from 'redux-saga';
import { all, fork } from 'redux-saga/effects';

import { authSaga } from '@/features/auth/saga/authSaga';
import { favouritesSaga } from '@/features/favourites/saga/favouritesSaga';

export function* rootSaga(): SagaIterator {
  yield all([fork(authSaga), fork(favouritesSaga)]);
}
