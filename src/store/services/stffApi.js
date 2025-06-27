import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import api from "../../api/api";

export const stffApi = createApi({
  reducerPath: "stffApi",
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
    getAllStaff: builder.query({
      query: () => `/staff`,
      providesTags: ["Auth"],
    }),
    getStaffById: builder.query({
      query: (id) => `/staff/${id}`,
      providesTags: ["Auth"],
    }),
  }),
});

export const {
	useGetAllStaffQuery,
	useGetStaffByIdQuery
} = stffApi;
