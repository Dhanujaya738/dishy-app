import { combineReducers } from '@reduxjs/toolkit';

import { dummyJsonApi } from '@/api/dummyJsonApi';
import { mealDbApi } from '@/api/mealDbApi';
import { authReducer } from '@/features/auth/redux/authSlice';
import { favouritesReducer } from '@/features/favourites/redux/favouritesSlice';
import { deepLinkReducer } from '@/features/sharing/redux/deepLinkSlice';

export const rootReducer = combineReducers({
  [dummyJsonApi.reducerPath]: dummyJsonApi.reducer,
  [mealDbApi.reducerPath]: mealDbApi.reducer,
  auth: authReducer,
  favourites: favouritesReducer,
  deepLink: deepLinkReducer,
});
