import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import api from "../../api/api";

export const testApi = createApi({
  reducerPath: "testApi",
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
  tagTypes: ["Test"],
  endpoints: (builder) => ({
    createTest: builder.mutation({
      query: (data) => ({
        url: `/test`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Auth"],
    }),
    updateTest: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/test/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Auth"],
    }),
    getAllTests: builder.query({
      query: () => `/test`,
      providesTags: ["Auth"],
    }),
    deleteTest: builder.mutation({
      query: (id) => ({
        url: `/test/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Auth"],
    }),
    getTestById: builder.query({
      query: (id) => `/test/${id}`,
      providesTags: ["Auth"],
    }),
  }),
});

export const {
  useCreateTestMutation, 
  useGetAllTestsQuery, 
  useUpdateTestMutation 
} = testApi;
