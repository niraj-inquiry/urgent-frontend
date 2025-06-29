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
      query: (patientId) => `/ocular/patient/${patientId}`,
      providesTags: ["Patient"],
    }),
    deleteOcularExam: builder.mutation({
      query: (id) => ({
        url: `/ocular/${id}`,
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
} = ocularExamApi;
