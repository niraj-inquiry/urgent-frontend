import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import api from "../../api/api";

export const testReportApi = createApi({
  reducerPath: "testReportApi",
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
    createPetTestReport: builder.mutation({
      query: (data) => ({
        url: "/pet_test_report",
        method: "POST",
        body: data,
					}),
					invalidatesTags:[""]
    }),
    editPetTestReport: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/pet_test_report/${id}`,
        method: "PUT", // or 'PATCH' if partial update
        body: data,
					}),
					invalidatesTags:[""]
    }),
    getAllPetTestReports: builder.query({
					query: () => "/pet_test_report",
					providesTags:[""]
    }),
  }),
});

export const {useCreatePetTestReportMutation, useEditPetTestReportMutation, useGetAllPetTestReportsQuery } = testReportApi;
