import React, { useEffect, useMemo } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { LoadingScreen } from '@/components/LoadingScreen';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useAppStore } from '@/redux/hooks';
import { useTheme } from '@/theme';

import { AuthStack } from './AuthStack';
import { createLinking } from './linking';
import { MainTabs } from './MainTabs';
import { buildNavigationTheme } from './navigationTheme';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

/**
 * Picks the app's branch from auth state. Signing in or out swaps the
 * screens, so the back button can never return to a screen the user
 * shouldn't see (React Navigation's recommended auth flow).
 */
export function RootNavigator() {
  const { isAuthenticated, restoring, restoreSession } = useAuth();
  const { colors, isDark } = useTheme();
  const theme = useMemo(() => buildNavigationTheme(colors, isDark), [colors, isDark]);
  const store = useAppStore();
  const linking = useMemo(() => createLinking(store), [store]);

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  if (restoring) {
    return <LoadingScreen />;
  }

  return (
    <NavigationContainer theme={theme} linking={linking}>
      <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
        {isAuthenticated ? (
          <Stack.Screen name="Main" component={MainTabs} />
        ) : (
          <Stack.Screen name="Auth" component={AuthStack} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
