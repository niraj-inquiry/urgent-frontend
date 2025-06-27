import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import api from "../../api/api";

export const dignosisApi = createApi({
  reducerPath: "dignosisApi",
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
    createDiagnosis: builder.mutation({
      query: (data) => ({
        url: `/dignosis`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Auth"],
    }),
    getAllDiagnosis: builder.query({
      query: () => `/dignosis`,
      providesTags: ["Auth"],
    }),
  }),
});

export const { useCreateDiagnosisMutation, useGetAllDiagnosisQuery } = dignosisApi;
