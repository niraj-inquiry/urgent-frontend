import { configureStore } from "@reduxjs/toolkit";
import adminReducer from './features/adminSlice'
import commonReducer from './features/commonSlice'
import { authApi } from "./services/authApi";
export const store = configureStore({
  reducer: {
    admin: adminReducer,
    common: commonReducer,
    [authApi.reducerPath]: authApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat([authApi.middleware]),
});
