import React, { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider as ReduxProvider } from 'react-redux';

import { SnackbarProvider } from '@/components/Snackbar';
import { store as appStore, type AppStore } from '@/redux/store';
import { ThemeProvider } from '@/theme';
import { loadThemePreference, saveThemePreference } from '@/theme/themeStorage';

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
  // MMKV is synchronous, so the saved theme is ready before the first frame (no flash).
  const [initialTheme] = useState(loadThemePreference);

  return (
    <ReduxProvider store={store}>
      <SafeAreaProvider>
        <ThemeProvider initialPreference={initialTheme} onPreferenceChange={saveThemePreference}>
          <SnackbarProvider>{children}</SnackbarProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </ReduxProvider>
  );
}
