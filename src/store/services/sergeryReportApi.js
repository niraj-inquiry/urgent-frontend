import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import api from "../../api/api";

export const sergeryReportApi = createApi({
  reducerPath: "sergeryReportApi",
  baseQuery: fetchBaseQuery({
    baseUrl: api,
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("accessToken");
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Patient", "Surgery"],
  endpoints: (builder) => ({
    // ✅ Create Surgery Report
    createSurgeryReport: builder.mutation({
      query: (data) => ({
        url: "/surgery_reports",
        method: "POST",
        body: data,
      }),
    }),

    // ✅ Get Patient Specific Reports
    getPatientSergerReport: builder.query({
      query: (patientId) => ({
        url: `/surgery_reports/patient/${patientId}`,
        method: "GET",
      }),
    }),
getAllSurgeryVisitsByPatient: builder.query({
  query: (patientId) => ({
    url: `/surgery-visits/patient/${patientId}`,
    method: "GET",
  }),
}),
    getLastSurgeryVisit: builder.query({
      query: (patientId) => ({
        url: `/surgery-visits/last-visit/${patientId}`,
        method: "GET",
      }),
    }),


    // ✅ Get All Reports
    getAllSurgeryReports: builder.query({
      query: () => ({
        url: `/surgery_reports`,
        method: "GET",
      }),
    }),

    // ✅ Create Surgery Visit (multipart/form-data support)
    createSurgeryVisit: builder.mutation({
      query: (formData) => ({
        url: "/surgery-visits",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Surgery"],
    }),
  }),
});

// ✅ Exporting hooks
export const {
  useCreateSurgeryReportMutation,
  useGetAllSurgeryReportsQuery,
  useGetPatientSergerReportQuery,
  useCreateSurgeryVisitMutation,
  useGetLastSurgeryVisitQuery,
useGetAllSurgeryVisitsByPatientQuery,

} = sergeryReportApi;
