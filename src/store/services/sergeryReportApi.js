import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import api from "../../api/api";

export const sergeryReportApi = createApi({
  reducerPath: "sergeryReportApi",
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
    createSurgeryReport: builder.mutation({
      query: (data) => ({
        url: "/surgery_reports",
        method: "POST",
        body: data,
      }),
    }),
    getPatientSergerReport: builder.query({
      query: (patientId) => ({
        url: `/surgery_reports/patient/${patientId}`,
        method: "GET",
      }),
    }),
    getAllSurgeryReports: builder.query({
      query: () => ({
        url: `/surgery_reports`,
        method: "GET",
      }),
    }),
  }),
});

export const { useCreateSurgeryReportMutation, useGetAllSurgeryReportsQuery, useGetPatientSergerReportQuery } = sergeryReportApi;
