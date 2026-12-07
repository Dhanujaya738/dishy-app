import React from 'react';
import { render, type RenderOptions } from '@testing-library/react-native';

import { AppProviders } from '@/app/providers/AppProviders';

/**
 * Renders a component inside the same providers the app uses (theme, safe area,
 * and later Redux + navigation), so component tests match real usage.
 * Testing Library v14 renders asynchronously, so always `await` this.
 */
export function renderWithProviders(ui: React.ReactElement, options?: RenderOptions) {
  return render(ui, { wrapper: AppProviders, ...options });
}
