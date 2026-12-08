import { combineReducers } from '@reduxjs/toolkit';

import { dummyJsonApi } from '@/api/dummyJsonApi';
import { authReducer } from '@/features/auth/redux/authSlice';

export const rootReducer = combineReducers({
  [dummyJsonApi.reducerPath]: dummyJsonApi.reducer,
  auth: authReducer,
});
