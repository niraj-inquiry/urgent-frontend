import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import api from "../../api/api";

export const medicalReportsApi = createApi({
  reducerPath: "medicalReportsApi",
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
    createMedicalReport: builder.mutation({
      query: (data) => ({
        url: `/medical_report`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Auth"],
    }),
    updateMedicalReport: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/medical_report/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Auth"],
    }),
    getMedicalReportsByPatientId: builder.query({
      query: (patientId) => `/medical_report/${patientId}`,
      providesTags: ["Auth"],
    }),
    deleteMedicalReport: builder.mutation({
      query: (id) => ({
        url: `/medical_report/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Auth"],
    }),
  }),
});

export const {
  useCreateMedicalReportMutation,
  useDeleteMedicalReportMutation,
  useGetMedicalReportsByPatientIdQuery,
  useUpdateMedicalReportMutation,
} = medicalReportsApi;
