import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import api from "../../api/api";

export const doctordashboardApi = createApi({
  reducerPath: "doctordashboardApi",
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
    getDoctorDashboard: builder.query({
      query: () => `/deshboard/doctor`,
      providesTags: ["Auth"],
    }),
  }),
});

export const { useGetDoctorDashboardQuery } = doctordashboardApi;
