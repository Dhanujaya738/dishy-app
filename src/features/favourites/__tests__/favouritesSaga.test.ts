import { call, put, select, takeLatest } from 'redux-saga/effects';

import { createAppStore } from '@/redux/store';
import { storage, StorageKeys } from '@/services/storage';

import { cake, curry, pie } from '../../../../test/fixtures/favourites';
import { selectFavourites } from '../redux/favouritesSelectors';
import { favouriteReinserted, favouritesLoaded, favouriteToggled } from '../redux/favouritesSlice';
import { favouritesSaga, loadFavouritesSaga, saveFavouritesSaga } from '../saga/favouritesSaga';
import { loadFavourites, saveFavourites } from '../utils/favouritesStorage';

beforeEach(() => storage.clearAll());

describe('favourites saga, step by step', () => {
  test('starts by loading, then saves after every toggle or undo', () => {
    const saga = favouritesSaga();
    expect(saga.next().value).toEqual(call(loadFavouritesSaga));
    expect(saga.next().value).toEqual(
      takeLatest([favouriteToggled.type, favouriteReinserted.type], saveFavouritesSaga),
    );
  });

  test('load: reads storage, then puts the list in the store', () => {
    const saga = loadFavouritesSaga();
    expect(saga.next().value).toEqual(call(loadFavourites));
    expect(saga.next([curry]).value).toEqual(put(favouritesLoaded([curry])));
  });

  test('load: a storage error still ends with an (empty) loaded list', () => {
    const saga = loadFavouritesSaga();
    saga.next();
    expect(saga.throw(new Error('disk full')).value).toEqual(put(favouritesLoaded([])));
  });

  test('save: selects the current list, then writes it', () => {
    const saga = saveFavouritesSaga();
    expect(saga.next().value).toEqual(select(selectFavourites));
    expect(saga.next([pie]).value).toEqual(call(saveFavourites, [pie]));
    expect(saga.next().done).toBe(true);
  });
});

describe('favourites saga with the real store', () => {
  test('a saved recipe is still there after the app restarts', () => {
    const firstRun = createAppStore();
    firstRun.dispatch(favouriteToggled(curry));
    firstRun.dispatch(favouriteToggled(pie));

    const secondRun = createAppStore();
    expect(secondRun.getState().favourites).toEqual({ items: [pie, curry], loaded: true });
  });

  test('broken or duplicate entries in storage are skipped, not crashed on', () => {
    storage.set(
      StorageKeys.FAVOURITES,
      JSON.stringify([curry, { id: 42 }, 'junk', curry, null, cake]),
    );
    expect(createAppStore().getState().favourites.items).toEqual([curry, cake]);
  });

  test('storage that is not JSON at all gives an empty list', () => {
    storage.set(StorageKeys.FAVOURITES, '{not json');
    expect(createAppStore().getState().favourites).toEqual({ items: [], loaded: true });
  });
});
