import { configureStore } from "@reduxjs/toolkit";
import adminReducer from "./features/adminSlice";
import commonReducer from "./features/commonSlice";
import { authApi } from "./services/authApi";
import { slotApi } from "./services/slotApi";
import { patientApi } from "./services/patientApi";
import { stffApi } from "./services/stffApi";
import { inventoryApi } from "./services/inventoryApi";
import { labsampleApi } from "./services/labsampleApi";
import { doctorApi } from "./services/doctorApi";
import { permissionApi } from "./services/permissionApi";
import { testReportApi } from "./services/testReportApi";
import { dashboardApi } from "./services/dashboardApi";
import { dignosisApi } from "./services/dignosisApi";
import { laboratoryinventoryApi } from "./services/laboratoryinventoryApi";
import { petmedicationApi } from "./services/petmedicationApi";
import { testApi } from "./services/testApi";
import { appointmentApi } from "./services/appointmentApi";
import { doctordashboardApi } from "./services/doctordashboardApi";
import { doctornotesApi } from "./services/doctornotesApi";
import { attendenceApi } from "./services/attendenceApi";
import { visitApi } from "./services/visitApi";
import { referalApi } from "./services/referalApi";
import { medicalReportsApi } from "./services/medicalReportsApi";
import { ocularExamApi } from "./services/ocularExamApi";
import { historyApi } from "./services/historyApi";

import { sergeryReportApi } from "./services/sergeryReportApi";
// import { historyApi } from "./services/historyApi";
export const store = configureStore({
  reducer: {
    admin: adminReducer,
    common: commonReducer,
    [authApi.reducerPath]: authApi.reducer,
    [slotApi.reducerPath]: slotApi.reducer,
    [patientApi.reducerPath]: patientApi.reducer,
    [stffApi.reducerPath]: stffApi.reducer,
    [inventoryApi.reducerPath]: inventoryApi.reducer,
    [labsampleApi.reducerPath]: labsampleApi.reducer,
    [doctorApi.reducerPath]: doctorApi.reducer,
    [permissionApi.reducerPath]: permissionApi.reducer,
    [testReportApi.reducerPath]: testReportApi.reducer,
    [appointmentApi.reducerPath]: appointmentApi.reducer,
    [dashboardApi.reducerPath]: dashboardApi.reducer,
    [dignosisApi.reducerPath]: dignosisApi.reducer,
    [doctordashboardApi.reducerPath]: doctordashboardApi.reducer,
    [doctornotesApi.reducerPath]: doctornotesApi.reducer,
    [laboratoryinventoryApi.reducerPath]: laboratoryinventoryApi.reducer,
    [petmedicationApi.reducerPath]: petmedicationApi.reducer,
    [testApi.reducerPath]: testApi.reducer,
    [attendenceApi.reducerPath]: attendenceApi.reducer,
    [visitApi.reducerPath]: visitApi.reducer,
    [referalApi.reducerPath]: referalApi.reducer,
    [medicalReportsApi.reducerPath]: medicalReportsApi.reducer,
    [ocularExamApi.reducerPath]: ocularExamApi.reducer,
    [historyApi.reducerPath]: historyApi.reducer,
    [sergeryReportApi.reducerPath]: sergeryReportApi.reducer,
    [historyApi.reducerPath]: historyApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat([
      authApi.middleware,
      slotApi.middleware,
      patientApi.middleware,
      stffApi.middleware,
      inventoryApi.middleware,
      labsampleApi.middleware,
      doctorApi.middleware,
      permissionApi.middleware,
      testReportApi.middleware,
      appointmentApi.middleware,
      dashboardApi.middleware,
      dignosisApi.middleware,
      doctordashboardApi.middleware,
      doctornotesApi.middleware,
      laboratoryinventoryApi.middleware,
      petmedicationApi.middleware,
      testApi.middleware,
      attendenceApi.middleware,
      visitApi.middleware,
      referalApi.middleware,
      medicalReportsApi.middleware,
      ocularExamApi.middleware,
      historyApi.middleware,
      sergeryReportApi.middleware,
      historyApi.middleware,
    ]),
});
