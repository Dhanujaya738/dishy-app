import React from 'react';
import { Share } from 'react-native';
import { fireEvent, screen } from '@testing-library/react-native';

import { renderWithProviders } from '../../../../test/renderWithProviders';
import { ShareButton } from '../components/ShareButton';

const recipe = { id: '52772', name: 'Teriyaki Chicken Casserole' };
const shareSpy = jest.spyOn(Share, 'share');

async function openSheet() {
  await renderWithProviders(<ShareButton recipe={recipe} />);
  await fireEvent.press(screen.getByRole('button', { name: 'Share Teriyaki Chicken Casserole' }));
}

beforeEach(() => {
  shareSpy.mockReset();
});

describe('ShareButton', () => {
  it('offers two clear choices', async () => {
    await openSheet();

    expect(screen.getByText('Share this recipe')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Share link' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Show QR code' })).toBeTruthy();
  });

  it('shares the recipe name and its dishy link, then confirms', async () => {
    shareSpy.mockResolvedValue({ action: Share.sharedAction, activityType: undefined });
    await openSheet();

    await fireEvent.press(screen.getByTestId('share-link'));

    expect(shareSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        message: 'Teriyaki Chicken Casserole on Dishy 🍲 Open it here: dishy://recipe/52772',
      }),
      expect.anything(),
    );
    expect(screen.queryByTestId('share-sheet')).toBeNull();
    expect(await screen.findByText('Link ready to share')).toBeTruthy();
  });

  it('says nothing when the user backs out of the share sheet (iOS)', async () => {
    shareSpy.mockResolvedValue({ action: Share.dismissedAction, activityType: undefined });
    await openSheet();

    await fireEvent.press(screen.getByTestId('share-link'));

    expect(screen.queryByTestId('snackbar')).toBeNull();
  });

  it('explains when sharing could not open', async () => {
    shareSpy.mockRejectedValue(new Error('no share target'));
    await openSheet();

    await fireEvent.press(screen.getByTestId('share-link'));

    expect(await screen.findByText("Couldn't open sharing. Please try again.")).toBeTruthy();
  });

  it('shows the same link as a QR code, and starts on the choices next time', async () => {
    await openSheet();

    await fireEvent.press(screen.getByTestId('share-show-qr'));

    expect(screen.getByText('Scan to open in Dishy')).toBeTruthy();
    expect(
      screen.getByLabelText('QR code that opens Teriyaki Chicken Casserole in Dishy'),
    ).toBeTruthy();
    expect(screen.getByTestId('share-qr-link')).toHaveTextContent('dishy://recipe/52772');

    await fireEvent.press(screen.getByTestId('share-qr-done'));
    expect(screen.queryByTestId('share-sheet')).toBeNull();

    await fireEvent.press(screen.getByTestId('share-button'));
    expect(screen.getByTestId('share-link')).toBeTruthy();
  });

  it('closes with the × button', async () => {
    await openSheet();

    await fireEvent.press(screen.getByTestId('share-sheet-close'));

    expect(screen.queryByTestId('share-sheet')).toBeNull();
  });
});
