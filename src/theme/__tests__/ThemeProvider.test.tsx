import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import * as ReactNative from 'react-native';

import { darkColors, lightColors } from '../colors';
import { ThemeProvider, useTheme } from '../ThemeProvider';

type Theme = ReturnType<typeof useTheme>;

/** Renders the provider and hands back the latest theme value it exposes. */
function renderTheme(props: Partial<React.ComponentProps<typeof ThemeProvider>> = {}) {
  const result: { current?: Theme } = {};
  function Probe() {
    result.current = useTheme();
    return null;
  }
  ReactTestRenderer.act(() => {
    ReactTestRenderer.create(
      <ThemeProvider {...props}>
        <Probe />
      </ThemeProvider>,
    );
  });
  return result as { current: Theme };
}

describe('ThemeProvider', () => {
  afterEach(() => jest.restoreAllMocks());

  test('follows the phone setting when the preference is "system"', () => {
    jest.spyOn(ReactNative, 'useColorScheme').mockReturnValue('dark');
    const theme = renderTheme();

    expect(theme.current.mode).toBe('dark');
    expect(theme.current.colors).toBe(darkColors);
  });

  test('toggleTheme switches mode and reports the new preference', () => {
    jest.spyOn(ReactNative, 'useColorScheme').mockReturnValue('light');
    const onPreferenceChange = jest.fn();
    const theme = renderTheme({ onPreferenceChange });

    expect(theme.current.colors).toBe(lightColors);
    ReactTestRenderer.act(() => theme.current.toggleTheme());

    expect(theme.current.mode).toBe('dark');
    expect(theme.current.preference).toBe('dark');
    expect(onPreferenceChange).toHaveBeenCalledWith('dark');
  });

  test('useTheme outside the provider fails with a clear message', () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    function Orphan() {
      useTheme();
      return null;
    }
    expect(() =>
      ReactTestRenderer.act(() => {
        ReactTestRenderer.create(<Orphan />);
      }),
    ).toThrow('useTheme must be used inside <ThemeProvider>');
  });
});
