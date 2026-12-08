import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider as ReduxProvider } from 'react-redux';

import { store as appStore, type AppStore } from '@/redux/store';
import { ThemeProvider } from '@/theme';

type AppProvidersProps = {
  children: React.ReactNode;
  /** Tests pass their own store so they never share state. */
  store?: AppStore;
};

/**
 * Every app-wide provider in one place, so App.tsx stays small and tests can
 * reuse the same setup.
 */
export function AppProviders({ children, store = appStore }: AppProvidersProps) {
  return (
    <ReduxProvider store={store}>
      <SafeAreaProvider>
        <ThemeProvider>{children}</ThemeProvider>
      </SafeAreaProvider>
    </ReduxProvider>
  );
}
