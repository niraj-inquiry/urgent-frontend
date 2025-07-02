import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import api from "../../api/api";

export const appointmentApi = createApi({
  reducerPath: "appointmentApi",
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
    createAppointment: builder.mutation({
      query: (data) => ({
        url: `/appointments`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Auth"],
    }),
    getAllAppointments: builder.query({
      query: () => `/appointments`,
      providesTags: ["Auth"],
    }),
    getAppointmentById: builder.query({
      query: (id) => `/appointments/${id}`,
      providesTags: ["Auth"],
    }),
    getAppointmentsByPatientId: builder.query({
      query: (patientId) => `/appointments/patient/${patientId}`,
      providesTags: ["Auth"],
    }),
    updateAppointment: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/appointments/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Auth"],
    }),
    deleteAppointment: builder.mutation({
      query: (id) => ({
        url: `/appointments/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Auth"],
    }),
    
  }),
});

export const {
  useCreateAppointmentMutation,
  useDeleteAppointmentMutation,
  useGetAllAppointmentsQuery,
  useGetAppointmentByIdQuery,
  useGetAppointmentsByPatientIdQuery,
  useUpdateAppointmentMutation,
} = appointmentApi;
