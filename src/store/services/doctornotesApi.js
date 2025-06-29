import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import api from "../../api/api";

export const doctornotesApi = createApi({
  reducerPath: "doctornotesApi",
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
  tagTypes: ["DoctorNotes"],
  endpoints: (builder) => ({
    createDoctorNote: builder.mutation({
      query: (data) => ({
        url: `/doctor_notes`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["DoctorNotes"],
    }),
    getDoctorNotes: builder.query({
      query: (patientId) => `/doctor_notes/${patientId}`,
      providesTags: ["DoctorNotes"],
    }),
  }),
});

export const { 
  useCreateDoctorNoteMutation,
  useGetDoctorNotesQuery 
} = doctornotesApi;