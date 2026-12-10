import {
  favouriteReinserted,
  favouritesLoaded,
  favouritesReducer,
  favouriteToggled,
  type FavouritesState,
} from '../redux/favouritesSlice';
import { cake, curry, pie } from '../../../../test/fixtures/favourites';

const empty: FavouritesState = { items: [], loaded: false };
const ids = (state: FavouritesState) => state.items.map(item => item.id);

describe('favouritesSlice', () => {
  test('toggling a new recipe saves it at the top (newest first)', () => {
    let state = favouritesReducer(empty, favouriteToggled(curry));
    state = favouritesReducer(state, favouriteToggled(pie));
    expect(ids(state)).toEqual([pie.id, curry.id]);
  });

  test('toggling a saved recipe removes it', () => {
    let state = favouritesReducer(empty, favouriteToggled(curry));
    state = favouritesReducer(state, favouriteToggled(curry));
    expect(state.items).toEqual([]);
  });

  test('never holds the same recipe twice', () => {
    let state = favouritesReducer(empty, favouriteToggled(curry));
    state = favouritesReducer(state, favouriteReinserted({ recipe: curry, index: 0 }));
    expect(ids(state)).toEqual([curry.id]);
  });

  test('undo puts a removed recipe back in its old place', () => {
    let state = favouritesReducer(empty, favouritesLoaded([cake, pie, curry]));
    state = favouritesReducer(state, favouriteToggled(pie));
    expect(ids(state)).toEqual([cake.id, curry.id]);

    state = favouritesReducer(state, favouriteReinserted({ recipe: pie, index: 1 }));
    expect(ids(state)).toEqual([cake.id, pie.id, curry.id]);
  });

  test('undo still works if the list got shorter in the meantime', () => {
    const state = favouritesReducer(empty, favouriteReinserted({ recipe: pie, index: 5 }));
    expect(ids(state)).toEqual([pie.id]);
  });

  test('loading replaces the list and marks it as loaded', () => {
    const state = favouritesReducer(empty, favouritesLoaded([curry]));
    expect(state).toEqual({ items: [curry], loaded: true });
  });
});
