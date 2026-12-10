import type { SagaIterator } from 'redux-saga';
import { call, put, select, takeLatest } from 'redux-saga/effects';

import type { RecipeSummary } from '@/features/recipes/types';

import { selectFavourites } from '../redux/favouritesSelectors';
import { favouriteReinserted, favouritesLoaded, favouriteToggled } from '../redux/favouritesSlice';
import { loadFavourites, saveFavourites } from '../utils/favouritesStorage';

/** Reads the saved list once on start-up. */
export function* loadFavouritesSaga(): SagaIterator {
  let items: RecipeSummary[] = [];
  try {
    items = yield call(loadFavourites);
  } finally {
    // Even if storage fails, the tab must stop waiting and show what it has.
    yield put(favouritesLoaded(items));
  }
}

/** After every change, writes the whole list back to the phone. */
export function* saveFavouritesSaga(): SagaIterator {
  const items: RecipeSummary[] = yield select(selectFavourites);
  try {
    yield call(saveFavourites, items);
  } catch {
    // The list in memory is still right; it is saved again on the next change.
  }
}

export function* favouritesSaga(): SagaIterator {
  yield call(loadFavouritesSaga);
  yield takeLatest([favouriteToggled.type, favouriteReinserted.type], saveFavouritesSaga);
}
