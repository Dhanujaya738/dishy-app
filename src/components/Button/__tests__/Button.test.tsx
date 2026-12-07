import React from 'react';
import { fireEvent, screen } from '@testing-library/react-native';

import { renderWithProviders } from '../../../../test/renderWithProviders';
import { Button } from '../Button';

describe('Button', () => {
  test('shows its title and calls onPress when tapped', async () => {
    const onPress = jest.fn();
    await renderWithProviders(<Button title="Save recipe" onPress={onPress} />);

    await fireEvent.press(screen.getByRole('button', { name: 'Save recipe' }));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  test('while loading it is busy and ignores taps', async () => {
    const onPress = jest.fn();
    await renderWithProviders(<Button title="Sign in" loading onPress={onPress} />);

    const button = screen.getByRole('button', { name: 'Sign in' });
    await fireEvent.press(button);

    expect(onPress).not.toHaveBeenCalled();
    expect(button).toBeBusy();
    expect(button).toBeDisabled();
  });

  test('a disabled button cannot be pressed', async () => {
    const onPress = jest.fn();
    await renderWithProviders(<Button title="Continue" disabled onPress={onPress} />);

    await fireEvent.press(screen.getByRole('button', { name: 'Continue' }));

    expect(onPress).not.toHaveBeenCalled();
  });
});
