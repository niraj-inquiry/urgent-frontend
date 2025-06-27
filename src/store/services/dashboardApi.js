import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import api from "../../api/api";

export const dashboardApi = createApi({
  reducerPath: "dashboardApi",
  baseQuery: fetchBaseQuery({
    baseUrl: api,
    prepareHeaders: (headers, { getState }) => {
      const token = localStorage.getItem("accessToken");
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Patient"],
  endpoints: (builder) => ({
    getDashboardData: builder.query({
      query: () => `/deshboard`,
      providesTags: ["Auth"],
    }),
    getLaboratoryDashboard: builder.query({
      query: () => `/deshboard/laboratory`,
      providesTags: ["Auth"],
    }),
  }),
});

export const { useGetDashboardDataQuery, useGetLaboratoryDashboardQuery } = dashboardApi;
