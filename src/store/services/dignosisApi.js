import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import api from "../../api/api";

export const dignosisApi = createApi({
  reducerPath: "dignosisApi",
  baseQuery: fetchBaseQuery({
    baseUrl: api,
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("accessToken");
      if (token) headers.set("authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  // 1 — use the same tag name everywhere (“Auth”)
  tagTypes: ["Auth"],
  endpoints: (builder) => ({
    createDiagnosis: builder.mutation({
      query: (data) => ({
        url: "/dignosis",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Auth"],
    }),
    getAllDiagnosis: builder.query({
      query: () => "/dignosis",
      providesTags: ["Auth"],
    }),
    getDiagonosisByPatientId: builder.query({
      query: (patientId) => ({
        url: `/dignosis/${patientId}`,
        method: "GET",
      }),
      providesTags: ["Auth"],
    }),
  }),
});

export const {
  useCreateDiagnosisMutation,
  useGetAllDiagnosisQuery,
  useGetDiagonosisByPatientIdQuery,
} = dignosisApi;
