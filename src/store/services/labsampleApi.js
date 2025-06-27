import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import api from "../../api/api";

export const labsampleApi = createApi({
  reducerPath: "labsampleApi",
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
  tagTypes: ["Slot"],
  endpoints: (builder) => ({
    createLabSample: builder.mutation({
      query: (data) => ({
        url: `/lab-samples`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Auth"],
    }),
    updateLabSample: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/lab-samples/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Auth"],
    }),
    getAllLabSamples: builder.query({
      query: () => `/lab-samples`,
      providesTags: ["Auth"],
    }),
    getLabSampleById: builder.query({
      query: (id) => `/lab-samples/${id}`,
      providesTags: ["Auth"],
    }),
    deleteLabSample: builder.mutation({
      query: (id) => ({
        url: `/lab-samples/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Auth"],
    }),
  }),
});

export const {
	useCreateLabSampleMutation,
	useDeleteLabSampleMutation,
	useGetAllLabSamplesQuery,
	useGetLabSampleByIdQuery,
	useUpdateLabSampleMutation
} = labsampleApi;
