import { combineReducers } from '@reduxjs/toolkit';

import { dummyJsonApi } from '@/api/dummyJsonApi';
import { mealDbApi } from '@/api/mealDbApi';
import { authReducer } from '@/features/auth/redux/authSlice';

export const rootReducer = combineReducers({
  [dummyJsonApi.reducerPath]: dummyJsonApi.reducer,
  [mealDbApi.reducerPath]: mealDbApi.reducer,
  auth: authReducer,
});
