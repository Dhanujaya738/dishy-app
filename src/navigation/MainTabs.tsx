import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { Icon, type IconName } from '@/components/Icon';
import { BADGE_MAX, FAVOURITES_TEXT } from '@/features/favourites/constants';
import { selectFavouriteCount } from '@/features/favourites/redux/favouritesSelectors';
import { ProfileScreen } from '@/features/profile/screens/ProfileScreen';
import { useOpenPendingRecipe } from '@/features/sharing/hooks/useOpenPendingRecipe';
import { useAppSelector } from '@/redux/hooks';
import { fontFamily, useTheme } from '@/theme';

import { FavouritesStack } from './FavouritesStack';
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
  const favouriteCount = useAppSelector(selectFavouriteCount);
  useOpenPendingRecipe();
  const badge =
    favouriteCount === 0
      ? undefined
      : favouriteCount > BADGE_MAX
      ? `${BADGE_MAX}+`
      : favouriteCount;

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
        component={FavouritesStack}
        options={{
          title: FAVOURITES_TEXT.title,
          tabBarBadge: badge,
          tabBarBadgeStyle: {
            backgroundColor: colors.primary,
            color: colors.onPrimary,
            fontFamily: fontFamily.semiBold,
          },
          // The badge is only a number on screen; say what it counts.
          tabBarAccessibilityLabel:
            favouriteCount > 0
              ? `${FAVOURITES_TEXT.title}, ${FAVOURITES_TEXT.count(favouriteCount)}`
              : FAVOURITES_TEXT.title,
        }}
      />
      <Tab.Screen name="ProfileTab" component={ProfileScreen} options={{ title: 'Profile' }} />
    </Tab.Navigator>
  );
}
