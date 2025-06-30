import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import api from "../../api/api";

export const visitApi = createApi({
  reducerPath: "visitApi",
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
    getVisitsByPatientId: builder.query({
      query: (patientId) => `/visits/${patientId}`,
      providesTags: ["Auth"],
    }),
    getTodayVisit: builder.query({
      query: (patientId) => ({
        url: `/visits/today/${patientId}`,
        method: "GET",
      }),
      providesTags: ["Auth"],
    }),
    createVisit: builder.mutation({
      query: (visitData) => ({
        url: "/visits",
        method: "POST",
        body: visitData,
      }),
      invalidatesTags: ["Auth"],
    }),
  }),
});

export const {
  useGetVisitsByPatientIdQuery,
  useGetTodayVisitQuery,
  useCreateVisitMutation,
} = visitApi;
