import React, { useContext, useEffect, useState } from 'react';
import { StatusBar, type StatusBarProps } from 'react-native';
import { NavigationContext } from '@react-navigation/native';

/**
 * A StatusBar that only applies while its screen is focused.
 *
 * React Native uses the last <StatusBar> that was mounted, and screens in
 * other tabs stay mounted. Without this, coming back to a recipe from the
 * Profile tab kept Profile's dark icons on top of the recipe photo.
 * Outside a navigator (e.g. the start-up loading screen) it always applies.
 */
export function FocusAwareStatusBar(props: StatusBarProps) {
  const navigation = useContext(NavigationContext);
  const [focused, setFocused] = useState(() => navigation?.isFocused() ?? true);

  useEffect(() => {
    if (!navigation) {
      return;
    }
    setFocused(navigation.isFocused());
    const unsubscribers = [
      navigation.addListener('focus', () => setFocused(true)),
      navigation.addListener('blur', () => setFocused(false)),
    ];
    return () => unsubscribers.forEach(unsubscribe => unsubscribe());
  }, [navigation]);

  return focused ? <StatusBar {...props} /> : null;
}
