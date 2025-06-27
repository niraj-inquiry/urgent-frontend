import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import api from "../../api/api";

export const slotApi = createApi({
  reducerPath: "slotApi",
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
    createSlot: builder.mutation({
      query: (data) => ({
        url: `/slots`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Slot"],
    }),
    getAllSlots: builder.query({
      query: () => `/slots`,
      providesTags: ["Slot"],
    }),
    getSlotById: builder.query({
      query: (id) => `/slots/${id}`,
      providesTags: ["Slot"],
    }),
    updateSlot: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/slots/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Slot"],
    }),
    deleteSlot: builder.mutation({
      query: (id) => ({
        url: `/slots/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Slot"],
    }),
  }),
});

export const {
	useCreateSlotMutation,
	useDeleteSlotMutation,
	useGetAllSlotsQuery,
	useGetSlotByIdQuery,
	useUpdateSlotMutation,
} = slotApi;