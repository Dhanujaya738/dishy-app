import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ThemeProvider } from '@/theme';

type AppProvidersProps = { children: React.ReactNode };

/**
 * Every app-wide provider in one place, so App.tsx stays small and tests can
 * reuse the same setup. Redux and navigation join here on Day 2.
 */
export function AppProviders({ children }: AppProvidersProps) {
  return (
    <SafeAreaProvider>
      <ThemeProvider>{children}</ThemeProvider>
    </SafeAreaProvider>
  );
}
