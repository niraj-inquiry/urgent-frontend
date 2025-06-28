import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import api from "../../api/api";

export const doctorApi = createApi({
  reducerPath: "doctorApi",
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
    getAllDoctors: builder.query({
      query: () => `/doctor`,
      providesTags: ["Auth"],
    }),
    getDoctorById: builder.query({
      query: (id) => `/doctor/${id}`,
      providesTags: ["Auth"],
    }),
  }),
});

export const { useGetAllDoctorsQuery, useGetDoctorByIdQuery } = doctorApi;
