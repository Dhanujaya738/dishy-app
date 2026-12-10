import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { FavouritesScreen } from '@/features/favourites/screens/FavouritesScreen';
import { RecipeDetailScreen } from '@/features/recipes/screens/RecipeDetailScreen';

import type { FavouritesStackParamList } from './types';

const Stack = createNativeStackNavigator<FavouritesStackParamList>();

/** A saved recipe opens inside this tab, so Back brings you back to your list. */
export function FavouritesStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Favourites" component={FavouritesScreen} />
      <Stack.Screen
        name="RecipeDetail"
        component={RecipeDetailScreen}
        options={{ animation: 'slide_from_right' }}
      />
    </Stack.Navigator>
  );
}
