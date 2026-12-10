import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

/**
 * Every route and its params in one place. A typo in a route name or a
 * missing param is a compile error, not a crash on the phone.
 */

export type AuthStackParamList = {
  SignIn: undefined;
  SignUp: undefined;
};

/** Recipe details open inside whichever tab you came from, so Back returns there. */
export type RecipeStackParamList = {
  /** Only the id travels: the screen loads the recipe itself (deep-link friendly). */
  RecipeDetail: { recipeId: string };
};

export type HomeStackParamList = { Home: undefined } & RecipeStackParamList;

export type FavouritesStackParamList = { Favourites: undefined } & RecipeStackParamList;

export type MainTabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  FavouritesTab: NavigatorScreenParams<FavouritesStackParamList>;
  ProfileTab: undefined;
};

/** Top level: only one branch exists at a time, picked by whether the user is signed in. */
export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
};

export type AuthScreenProps<T extends keyof AuthStackParamList> = NativeStackScreenProps<
  AuthStackParamList,
  T
>;

export type HomeScreenProps<T extends keyof HomeStackParamList> = CompositeScreenProps<
  NativeStackScreenProps<HomeStackParamList, T>,
  BottomTabScreenProps<MainTabParamList>
>;

export type FavouritesScreenProps<T extends keyof FavouritesStackParamList> = CompositeScreenProps<
  NativeStackScreenProps<FavouritesStackParamList, T>,
  BottomTabScreenProps<MainTabParamList>
>;

/** Works in both the Home and the Favourites stack. */
export type RecipeDetailScreenProps = CompositeScreenProps<
  NativeStackScreenProps<RecipeStackParamList, 'RecipeDetail'>,
  BottomTabScreenProps<MainTabParamList>
>;

export type TabScreenProps<T extends keyof MainTabParamList> = BottomTabScreenProps<
  MainTabParamList,
  T
>;

declare global {
  namespace ReactNavigation {
    // Lets useNavigation() know every route without passing generics everywhere.
    interface RootParamList extends RootStackParamList {}
  }
}
