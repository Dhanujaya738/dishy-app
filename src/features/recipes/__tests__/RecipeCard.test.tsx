import React from 'react';
import { fireEvent, screen } from '@testing-library/react-native';

import { storage } from '@/services/storage';

import { curry } from '../../../../test/fixtures/favourites';
import { renderWithProviders } from '../../../../test/renderWithProviders';
import { RecipeCard } from '../components/RecipeCard';

const heartLabel = 'Save Chicken Handi to favourites';
/** What a screen reader hears: the heart is a toggle that is on or off. */
const heartIsOn = () => screen.getByLabelText(heartLabel).props.accessibilityState?.checked;

// Favourites are saved to the phone, so each test starts with an empty list.
beforeEach(() => storage.clearAll());

describe('RecipeCard', () => {
  test('shows the name and category and opens the recipe when tapped', async () => {
    const onPress = jest.fn();
    await renderWithProviders(<RecipeCard recipe={curry} width={160} onPress={onPress} />);

    expect(screen.getByText('Chicken Handi')).toBeTruthy();
    expect(screen.getByText('Chicken')).toBeTruthy();

    await fireEvent.press(screen.getByLabelText('Chicken Handi, Chicken'));
    expect(onPress).toHaveBeenCalledWith(curry);
  });

  test('the heart saves the recipe and says so', async () => {
    const { store } = await renderWithProviders(
      <RecipeCard recipe={curry} width={160} onPress={jest.fn()} />,
    );
    expect(heartIsOn()).toBe(false);

    await fireEvent.press(screen.getByLabelText(heartLabel));

    expect(heartIsOn()).toBe(true);
    expect(screen.getByText('Saved to Favourites')).toBeTruthy();
    expect(store.getState().favourites.items).toEqual([curry]);
  });

  test('tapping again removes it, and Undo brings it back', async () => {
    const { store } = await renderWithProviders(
      <RecipeCard recipe={curry} width={160} onPress={jest.fn()} />,
    );
    await fireEvent.press(screen.getByLabelText(heartLabel));
    await fireEvent.press(screen.getByLabelText(heartLabel));

    expect(screen.getByText('Removed from Favourites')).toBeTruthy();
    expect(store.getState().favourites.items).toEqual([]);

    await fireEvent.press(screen.getByText('Undo'));

    expect(store.getState().favourites.items).toEqual([curry]);
    expect(heartIsOn()).toBe(true);
  });
});
