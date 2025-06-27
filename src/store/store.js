import { configureStore } from "@reduxjs/toolkit";
import adminReducer from './features/adminSlice'
import commonReducer from './features/commonSlice'
import { authApi } from "./services/authApi";
import { slotApi } from "./services/slotApi";
import { patientApi } from "./services/patientApi";
import { stffApi } from "./services/stffApi";
export const store = configureStore({
  reducer: {
    admin: adminReducer,
    common: commonReducer,
    [authApi.reducerPath]: authApi.reducer,
    [slotApi.reducerPath]: slotApi.reducer,
    [patientApi.reducerPath]: patientApi.reducer,
     [stffApi.reducerPath]: stffApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat([authApi.middleware, slotApi.middleware, patientApi.middleware, stffApi.middleware]),
});
