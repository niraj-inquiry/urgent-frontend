import { configureStore } from "@reduxjs/toolkit";
import adminReducer from './features/adminSlice'
import commonReducer from './features/commonSlice'
export const store = configureStore({
  reducer: {
    admin: adminReducer,
    common: commonReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat([]),
});
