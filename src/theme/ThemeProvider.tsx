import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';

import { darkColors, lightColors, type ColorTokens } from './colors';
import { flavourColors, type Flavour, type FlavourColors } from './flavours';

export type ColorMode = 'light' | 'dark';
/** What the user picked on the Profile screen. 'system' follows the phone setting. */
export type ThemePreference = ColorMode | 'system';

type ThemeContextValue = {
  mode: ColorMode;
  isDark: boolean;
  colors: ColorTokens;
  preference: ThemePreference;
  setPreference: (preference: ThemePreference) => void;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

type ThemeProviderProps = {
  children: React.ReactNode;
  /** Starting preference, e.g. a value restored from storage. Defaults to following the system. */
  initialPreference?: ThemePreference;
  /** Called whenever the user changes the preference, so it can be saved. */
  onPreferenceChange?: (preference: ThemePreference) => void;
};

export function ThemeProvider({
  children,
  initialPreference = 'system',
  onPreferenceChange,
}: ThemeProviderProps) {
  const systemScheme = useColorScheme();
  const [preference, setPreferenceState] = useState<ThemePreference>(initialPreference);

  const mode: ColorMode =
    preference === 'system' ? (systemScheme === 'dark' ? 'dark' : 'light') : preference;

  const setPreference = useCallback(
    (next: ThemePreference) => {
      setPreferenceState(next);
      onPreferenceChange?.(next);
    },
    [onPreferenceChange],
  );

  const toggleTheme = useCallback(() => {
    setPreference(mode === 'dark' ? 'light' : 'dark');
  }, [mode, setPreference]);

  // Memoised so consumers only re-render when the theme really changes (Session 3).
  const value = useMemo<ThemeContextValue>(
    () => ({
      mode,
      isDark: mode === 'dark',
      colors: mode === 'dark' ? darkColors : lightColors,
      preference,
      setPreference,
      toggleTheme,
    }),
    [mode, preference, setPreference, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/**
 * Forces one colour mode for everything inside it, whatever the app setting.
 * Used by Sign in / Sign up, which are always dark like a film poster so the
 * food photos glow. The user's own preference is left untouched.
 */
export function ColorModeScope({ mode, children }: { mode: ColorMode; children: React.ReactNode }) {
  const parent = useTheme();
  const value = useMemo<ThemeContextValue>(
    () => ({
      ...parent,
      mode,
      isDark: mode === 'dark',
      colors: mode === 'dark' ? darkColors : lightColors,
    }),
    [parent, mode],
  );
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used inside <ThemeProvider>');
  }
  return context;
}

/**
 * Builds a StyleSheet from the current colours and rebuilds it only when the
 * theme changes. Usage: `const styles = useThemedStyles(createStyles);`
 */
export function useThemedStyles<T>(factory: (colors: ColorTokens) => T): T {
  const { colors } = useTheme();
  return useMemo(() => factory(colors), [factory, colors]);
}

/** The colours of one flavour (see flavours.ts) in the current theme. */
export function useFlavour(flavour: Flavour): FlavourColors {
  const { mode } = useTheme();
  return useMemo(() => flavourColors(flavour, mode), [flavour, mode]);
}
