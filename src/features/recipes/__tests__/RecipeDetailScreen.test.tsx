import React from 'react';
import { fireEvent, screen } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { mealDbApi } from '@/api/mealDbApi';
import type { HomeStackParamList } from '@/navigation/types';
import { createAppStore, type AppStore } from '@/redux/store';

import { fixtureMeal, MEALDB_PATHS } from '../../../../test/fixtures/meals';
import { mockFetch } from '../../../../test/mockFetch';
import { renderWithProviders } from '../../../../test/renderWithProviders';
import { RecipeDetailScreen } from '../screens/RecipeDetailScreen';

const Stack = createNativeStackNavigator<HomeStackParamList>();
let store: AppStore;

function renderDetail(recipeId: string) {
  store = createAppStore();
  return renderWithProviders(
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen
          name="RecipeDetail"
          component={RecipeDetailScreen}
          initialParams={{ recipeId }}
        />
      </Stack.Navigator>
    </NavigationContainer>,
    { store },
  );
}

afterEach(() => {
  store.dispatch(mealDbApi.util.resetApiState());
});

describe('RecipeDetailScreen', () => {
  it('shows the recipe with its size, ingredients and numbered steps', async () => {
    mockFetch({ [MEALDB_PATHS.lookup]: { status: 200, body: { meals: [fixtureMeal] } } });
    await renderDetail('52772');

    expect(await screen.findByTestId('recipe-title')).toHaveTextContent(
      'Teriyaki Chicken Casserole',
    );
    expect(screen.getByTestId('recipe-summary')).toHaveAccessibleName('3 ingredients · 3 steps');
    expect(screen.getByLabelText('Step 3. Bake for 35 minutes.')).toBeTruthy();
    expect(screen.getByTestId('recipe-video')).toBeTruthy();
  });

  it('ticks an ingredient off when tapped', async () => {
    mockFetch({ [MEALDB_PATHS.lookup]: { status: 200, body: { meals: [fixtureMeal] } } });
    await renderDetail('52772');

    const water = await screen.findByLabelText('1/2 cup water');
    expect(water).not.toBeChecked();

    await fireEvent.press(water);

    expect(screen.getByLabelText('1/2 cup water')).toBeChecked();
  });

  it('explains when a recipe no longer exists', async () => {
    mockFetch({ [MEALDB_PATHS.lookup]: { status: 200, body: { meals: null } } });
    await renderDetail('999999');

    expect(await screen.findByTestId('recipe-not-found')).toBeTruthy();
    expect(screen.getByText('Back to Home')).toBeTruthy();
  });
});
