import type { SagaIterator } from 'redux-saga';
import { call, put, select, takeLatest } from 'redux-saga/effects';

import { selectCurrentUser } from '@/features/auth/redux/authSelectors';
import { loginSuccess, signedOut } from '@/features/auth/redux/authSlice';
import type { AuthUser } from '@/features/auth/types';
import type { RecipeSummary } from '@/features/recipes/types';

import { selectFavourites } from '../redux/favouritesSelectors';
import { favouriteReinserted, favouritesLoaded, favouriteToggled } from '../redux/favouritesSlice';
import { loadFavourites, saveFavourites } from '../utils/favouritesStorage';

/** When someone signs in (or the app restores their session), read their own list. */
export function* loadFavouritesSaga(action: ReturnType<typeof loginSuccess>): SagaIterator {
  let items: RecipeSummary[] = [];
  try {
    items = yield call(loadFavourites, action.payload.user.id);
  } finally {
    // Even if storage fails, the tab must stop waiting and show what it has.
    yield put(favouritesLoaded(items));
  }
}

/** On sign-out the list leaves memory, so the next person can't see it. It stays saved on the phone. */
export function* clearFavouritesSaga(): SagaIterator {
  yield put(favouritesLoaded([]));
}

/** After every change, writes the whole list back to the phone under the signed-in account. */
export function* saveFavouritesSaga(): SagaIterator {
  const user: AuthUser | null = yield select(selectCurrentUser);
  if (!user) {
    return;
  }
  const items: RecipeSummary[] = yield select(selectFavourites);
  try {
    yield call(saveFavourites, user.id, items);
  } catch {
    // The list in memory is still right; it is saved again on the next change.
  }
}

export function* favouritesSaga(): SagaIterator {
  yield takeLatest(loginSuccess.type, loadFavouritesSaga);
  yield takeLatest(signedOut.type, clearFavouritesSaga);
  yield takeLatest([favouriteToggled.type, favouriteReinserted.type], saveFavouritesSaga);
}
