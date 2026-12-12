import { call, put, select, takeLatest } from 'redux-saga/effects';

import { selectCurrentUser } from '@/features/auth/redux/authSelectors';
import { loginSuccess, signedOut } from '@/features/auth/redux/authSlice';
import { createAppStore } from '@/redux/store';
import { favouritesKeyFor, storage, StorageKeys } from '@/services/storage';

import { fixtureUser } from '../../../../test/fixtures/auth';
import { cake, curry, pie } from '../../../../test/fixtures/favourites';
import { selectFavourites } from '../redux/favouritesSelectors';
import { favouriteReinserted, favouritesLoaded, favouriteToggled } from '../redux/favouritesSlice';
import {
  clearFavouritesSaga,
  favouritesSaga,
  loadFavouritesSaga,
  saveFavouritesSaga,
} from '../saga/favouritesSaga';
import { loadFavourites, saveFavourites } from '../utils/favouritesStorage';

beforeEach(() => storage.clearAll());

const emily = loginSuccess({ token: 'token-1', user: fixtureUser });
const otherUser = { ...fixtureUser, id: 2, username: 'michaelw', firstName: 'Michael' };

/** A fresh store (like an app start) with the given person signed in. */
function signedInStore(user = fixtureUser) {
  const store = createAppStore();
  store.dispatch(loginSuccess({ token: 'token', user }));
  return store;
}

describe('favourites saga, step by step', () => {
  test('loads on sign-in, clears on sign-out, saves after every toggle or undo', () => {
    const saga = favouritesSaga();
    expect(saga.next().value).toEqual(takeLatest(loginSuccess.type, loadFavouritesSaga));
    expect(saga.next().value).toEqual(takeLatest(signedOut.type, clearFavouritesSaga));
    expect(saga.next().value).toEqual(
      takeLatest([favouriteToggled.type, favouriteReinserted.type], saveFavouritesSaga),
    );
  });

  test("load: reads the signed-in person's list, then puts it in the store", () => {
    const saga = loadFavouritesSaga(emily);
    expect(saga.next().value).toEqual(call(loadFavourites, fixtureUser.id));
    expect(saga.next([curry]).value).toEqual(put(favouritesLoaded([curry])));
  });

  test('load: a storage error still ends with an (empty) loaded list', () => {
    const saga = loadFavouritesSaga(emily);
    saga.next();
    expect(saga.throw(new Error('disk full')).value).toEqual(put(favouritesLoaded([])));
  });

  test('save: writes the current list under the signed-in account', () => {
    const saga = saveFavouritesSaga();
    expect(saga.next().value).toEqual(select(selectCurrentUser));
    expect(saga.next(fixtureUser).value).toEqual(select(selectFavourites));
    expect(saga.next([pie]).value).toEqual(call(saveFavourites, fixtureUser.id, [pie]));
    expect(saga.next().done).toBe(true);
  });

  test('save: does nothing when nobody is signed in', () => {
    const saga = saveFavouritesSaga();
    saga.next();
    expect(saga.next(null).done).toBe(true);
  });
});

describe('favourites saga with the real store', () => {
  test('a saved recipe is still there after the app restarts', () => {
    const firstRun = signedInStore();
    firstRun.dispatch(favouriteToggled(curry));
    firstRun.dispatch(favouriteToggled(pie));

    const secondRun = signedInStore();
    expect(secondRun.getState().favourites).toEqual({ items: [pie, curry], loaded: true });
  });

  test("signing out hides the list, and the next person doesn't see it", () => {
    const store = signedInStore();
    store.dispatch(favouriteToggled(curry));

    store.dispatch(signedOut());
    expect(store.getState().favourites.items).toEqual([]);

    store.dispatch(loginSuccess({ token: 'token-2', user: otherUser }));
    expect(store.getState().favourites.items).toEqual([]);

    store.dispatch(loginSuccess({ token: 'token-1', user: fixtureUser }));
    expect(store.getState().favourites.items).toEqual([curry]);
  });

  test('a list saved before favourites were per account moves to the first person who signs in', () => {
    storage.set(StorageKeys.FAVOURITES, JSON.stringify([cake]));

    expect(signedInStore().getState().favourites.items).toEqual([cake]);
    expect(storage.contains(StorageKeys.FAVOURITES)).toBe(false);
    expect(signedInStore(otherUser).getState().favourites.items).toEqual([]);
  });

  test('broken or duplicate entries in storage are skipped, not crashed on', () => {
    storage.set(
      favouritesKeyFor(fixtureUser.id),
      JSON.stringify([curry, { id: 42 }, 'junk', curry, null, cake]),
    );
    expect(signedInStore().getState().favourites.items).toEqual([curry, cake]);
  });

  test('storage that is not JSON at all gives an empty list', () => {
    storage.set(favouritesKeyFor(fixtureUser.id), '{not json');
    expect(signedInStore().getState().favourites).toEqual({ items: [], loaded: true });
  });
});
