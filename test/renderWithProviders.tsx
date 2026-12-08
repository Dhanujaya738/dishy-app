import React from 'react';
import { render, type RenderOptions } from '@testing-library/react-native';

import { AppProviders } from '@/app/providers/AppProviders';
import { createAppStore, type AppStore } from '@/redux/store';

type Options = RenderOptions & {
  /** Defaults to a fresh store, so every test starts clean. */
  store?: AppStore;
};

/**
 * Renders a component inside the same providers the app uses (Redux, theme,
 * safe area), so component tests match real usage. Returns the store too,
 * so tests can check dispatched state.
 * Testing Library v14 renders asynchronously, so always `await` this.
 */
export async function renderWithProviders(
  ui: React.ReactElement,
  { store = createAppStore(), ...options }: Options = {},
) {
  const Wrapper = ({ children }: { children: React.ReactNode }) => (
    <AppProviders store={store}>{children}</AppProviders>
  );
  const result = await render(ui, { wrapper: Wrapper, ...options });
  return { ...result, store };
}
