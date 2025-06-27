import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import api from "../../api/api";

export const laboratoryinventoryApi = createApi({
  reducerPath: "laboratoryinventoryApi",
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
    createLaboratoryInventory: builder.mutation({
      query: (data) => ({
        url: `/laboratory_inventory`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Auth"],
    }),
    getAllLaboratoryInventory: builder.query({
      query: () => `/laboratory_inventory`,
      providesTags: ["Auth"],
    }),
  }),
});

export const {  useCreateLaboratoryInventoryMutation, useGetAllLaboratoryInventoryQuery} = laboratoryinventoryApi;
