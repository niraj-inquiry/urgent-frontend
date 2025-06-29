import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import api from "../../api/api";

export const ocularExamApi = createApi({
  reducerPath: "ocularExamApi",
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
    createOcularExam: builder.mutation({
      query: (data) => ({
        url: `/ocular`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Patient"],
    }),
    updateOcularExam: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/ocular/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Patient"],
    }),
    getOcularExamByPatientId: builder.query({
      query: (patientId) => ({
        url: `/ocular/patient/${patientId}`,
        method: "GET",
      }),
      providesTags: ["Patient"],
    }),
    deleteOcularExam: builder.mutation({
      query: (id) => ({
        url: `/ocular/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Patient"],
    }),
    createOcularassesment: builder.mutation({
      query: (data) => ({
        url: `/visionassessment`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Patient"],
    }),
    updateOcularassesment: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/visionassessment/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Patient"],
    }),
    getOcularassesmentByPatientId: builder.query({
      query: (patientId) => ({
        url: `/visionassessment/${patientId}`,
        method: "GET",
      }),
      providesTags: ["Patient"],
    }),
    deleteOcularassesment: builder.mutation({
      query: (id) => ({
        url: `/visionassessment/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Patient"],
    }),
    createOcularDiagonosis: builder.mutation({
      query: (data) => ({
        url: `/oculardiagnostics`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Patient"],
    }),
    updateOcularDiagonosis: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/oculardiagnostics/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Patient"],
    }),
    getOcularDiagonosisByPatientId: builder.query({
      query: (patientId) => ({
        url: `/oculardiagnostics/${patientId}`,
        method: "GET",
      }),
      providesTags: ["Patient"],
    }),
    deleteOcularDiagonosis: builder.mutation({
      query: (id) => ({
        url: `/oculardiagnostics/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Patient"],
    }),
  }),
});

export const {
  useCreateOcularExamMutation,
  useDeleteOcularExamMutation,
  useGetOcularExamByPatientIdQuery,
  useUpdateOcularExamMutation,
  useCreateOcularassesmentMutation,
  useUpdateOcularassesmentMutation,
  useGetOcularassesmentByPatientIdQuery,
  useDeleteOcularassesmentMutation,
  useCreateOcularDiagonosisMutation,
  useUpdateOcularDiagonosisMutation,
  useGetOcularDiagonosisByPatientIdQuery,
  useDeleteOcularDiagonosisMutation,
} = ocularExamApi;
