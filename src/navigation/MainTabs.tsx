import React from 'react';
import { createBottomTabNavigator, type BottomTabBarProps } from '@react-navigation/bottom-tabs';

import { type IconName } from '@/components/Icon';
import { BADGE_MAX, FAVOURITES_TEXT } from '@/features/favourites/constants';
import { selectFavouriteCount } from '@/features/favourites/redux/favouritesSelectors';
import { ProfileScreen } from '@/features/profile/screens/ProfileScreen';
import { useOpenPendingRecipe } from '@/features/sharing/hooks/useOpenPendingRecipe';
import { useAppSelector } from '@/redux/hooks';

import { FavouritesStack } from './FavouritesStack';
import { FloatingTabBar } from './FloatingTabBar';
import { HomeStack } from './HomeStack';
import type { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

const tabIcons: Record<keyof MainTabParamList, IconName> = {
  HomeTab: 'home',
  FavouritesTab: 'heart',
  ProfileTab: 'user',
};

/** Built outside the component so React doesn't see a new tab bar component each render. */
const renderTabBar = (props: BottomTabBarProps) => <FloatingTabBar {...props} icons={tabIcons} />;

/** Three tabs, each with an icon and a text label (icons alone are easy to misread). */
export function MainTabs() {
  const favouriteCount = useAppSelector(selectFavouriteCount);
  useOpenPendingRecipe();
  const badge =
    favouriteCount === 0
      ? undefined
      : favouriteCount > BADGE_MAX
      ? `${BADGE_MAX}+`
      : favouriteCount;

  return (
    <Tab.Navigator tabBar={renderTabBar} screenOptions={{ headerShown: false }}>
      <Tab.Screen name="HomeTab" component={HomeStack} options={{ title: 'Home' }} />
      <Tab.Screen
        name="FavouritesTab"
        component={FavouritesStack}
        options={{
          title: FAVOURITES_TEXT.title,
          tabBarBadge: badge,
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
