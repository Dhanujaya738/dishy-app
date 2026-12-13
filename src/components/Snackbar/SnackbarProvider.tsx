import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { AccessibilityInfo, StyleSheet, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import { Snackbar } from './Snackbar';

export type SnackbarOptions = {
  message: string;
  /** Short action word, e.g. "Undo". */
  actionLabel?: string;
  onAction?: () => void;
};

type SnackbarContextValue = {
  show: (options: SnackbarOptions) => void;
  hide: () => void;
  /** Extra space a screen needs at the bottom, e.g. for its own action bar. */
  setLift: (height: number) => void;
  /** The tab bar reports its real height (0 while it is hidden). */
  setTabBarHeight: (height: number) => void;
};

/** How long a snackbar stays: longer when there is something to tap. */
const DURATION_MS = { plain: 3000, withAction: 5000 } as const;

const SnackbarContext = createContext<SnackbarContextValue | undefined>(undefined);

/**
 * One snackbar for the whole app. A new message replaces the current one,
 * so messages never pile up on top of each other.
 */
export function SnackbarProvider({ children }: { children: React.ReactNode }) {
  const [current, setCurrent] = useState<(SnackbarOptions & { id: number }) | null>(null);
  const nextId = useRef(0);
  const [lift, setLift] = useState(0);
  const [tabBarHeight, setTabBarHeight] = useState(0);

  const hide = useCallback(() => setCurrent(null), []);

  const show = useCallback((options: SnackbarOptions) => {
    nextId.current += 1;
    setCurrent({ ...options, id: nextId.current });
    // Screen readers don't see new views appear on their own, so say it out loud.
    AccessibilityInfo.announceForAccessibility(
      options.actionLabel
        ? `${options.message}. ${options.actionLabel} available.`
        : options.message,
    );
  }, []);

  useEffect(() => {
    if (!current) {
      return;
    }
    const timer = setTimeout(
      hide,
      current.actionLabel ? DURATION_MS.withAction : DURATION_MS.plain,
    );
    return () => clearTimeout(timer);
  }, [current, hide]);

  const value = useMemo(() => ({ show, hide, setLift, setTabBarHeight }), [show, hide]);

  return (
    <SnackbarContext.Provider value={value}>
      <View style={styles.root}>
        {children}
        {current ? (
          <Snackbar
            key={current.id}
            message={current.message}
            actionLabel={current.actionLabel}
            // Sits just above whatever is at the bottom: the tab bar, or a
            // screen's own bar (the recipe page's Save / Share).
            offset={Math.max(lift, tabBarHeight)}
            onAction={() => {
              hide();
              current.onAction?.();
            }}
          />
        ) : null}
      </View>
    </SnackbarContext.Provider>
  );
}

export function useSnackbar(): SnackbarContextValue {
  const context = useContext(SnackbarContext);
  if (!context) {
    throw new Error('useSnackbar must be used inside <SnackbarProvider>');
  }
  return context;
}

const styles = StyleSheet.create({ root: { flex: 1 } });

/**
 * While the calling screen is open, shows snackbars `height` higher so they
 * don't cover the screen's own bottom bar.
 */
export function useSnackbarLift(height: number) {
  const { setLift } = useSnackbar();
  useFocusEffect(
    useCallback(() => {
      setLift(height);
      return () => setLift(0);
    }, [height, setLift]),
  );
}
