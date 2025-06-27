import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import api from "../../api/api";

export const inventoryApi = createApi({
  reducerPath: "inventoryApi",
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
    createInventory: builder.mutation({
      query: (data) => ({
        url: `/inventory`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Auth"],
    }),
    updateInventory: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/inventory/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Auth"],
    }),
    getAllInventory: builder.query({
      query: () => `/inventory`,
      providesTags: ["Auth"],
    }),
    getInventoryById: builder.query({
      query: (id) => `/inventory/byid/${id}`,
      providesTags: ["Auth"],
    }),
    getInventoryDashboard: builder.query({
      query: () => `/inventory/dashboard`,
      providesTags: ["Auth"],
    }),
    deleteInventory: builder.mutation({
      query: (id) => ({
        url: `/inventory/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Auth"],
    }),
    getInventoryChart: builder.query({
      query: () => `/inventory/chart`,
      providesTags: ["Auth"],
    }),
  }),
});

export const {
	useCreateInventoryMutation,
	useDeleteInventoryMutation,
	useGetAllInventoryQuery,
	useGetInventoryByIdQuery,
	useGetInventoryChartQuery,
	useGetInventoryDashboardQuery,
	useUpdateInventoryMutation,
	
} = inventoryApi;
