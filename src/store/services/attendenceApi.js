import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import api from "../../api/api";

export const attendenceApi = createApi({
  reducerPath: "attendenceApi",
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
    createCheckIn: builder.mutation({
      query: (data) => ({
        url: `/attendance/clockIn`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Auth"],
    }),
    createCheckOut: builder.mutation({
      query: (data) => ({
        url: `/attendance/clockOut`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Auth"],
    }),
    getAttendanceByUserId: builder.query({
      query: (userId) => `/attendance/user/${userId}`,
      providesTags: ["Auth"],
    }),
  }),
});

export const {
  useCreateCheckInMutation,
  useCreateCheckOutMutation,
  useGetAttendanceByUserIdQuery,
} = attendenceApi;
