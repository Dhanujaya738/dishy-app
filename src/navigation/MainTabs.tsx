import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { Icon, type IconName } from '@/components/Icon';
import { FavouritesScreen } from '@/features/favourites/screens/FavouritesScreen';
import { ProfileScreen } from '@/features/profile/screens/ProfileScreen';
import { fontFamily, useTheme } from '@/theme';

import { HomeStack } from './HomeStack';
import type { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

const tabIcons: Record<keyof MainTabParamList, IconName> = {
  HomeTab: 'home',
  FavouritesTab: 'heart',
  ProfileTab: 'user',
};

/** Built outside the component so React doesn't see a new icon component each render. */
function tabIcon(routeName: keyof MainTabParamList) {
  return ({ focused, size }: { focused: boolean; size: number }) => (
    <Icon name={tabIcons[routeName]} size={size} color={focused ? 'primary' : 'textMuted'} />
  );
}

/** Three tabs, each with an icon and a text label (icons alone are easy to misread). */
export function MainTabs() {
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
        tabBarLabelStyle: { fontFamily: fontFamily.medium, fontSize: 12 },
        tabBarIcon: tabIcon(route.name),
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeStack} options={{ title: 'Home' }} />
      <Tab.Screen
        name="FavouritesTab"
        component={FavouritesScreen}
        options={{ title: 'Favourites' }}
      />
      <Tab.Screen name="ProfileTab" component={ProfileScreen} options={{ title: 'Profile' }} />
    </Tab.Navigator>
  );
}
