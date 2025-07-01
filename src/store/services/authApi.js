import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import api from "../../api/api";


export const authApi = createApi({
  reducerPath: "authApi",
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
  tagTypes: ["Auth"],
  endpoints: (builder) => ({
    patientAuth: builder.mutation({
      query: (User) => ({
        url: "/auth/patients",
        method: "POST",
        body: User,
      }),
      invalidatesTags: ["Auth"],
    }),
    updatePatient: builder.mutation({
      query: ({ patientId, ...data }) => ({
        url: `/auth/patients/${patientId}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Auth"],
    }),
    userLogin: builder.mutation({
      query: (data) => ({
        url: `/auth/login`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Auth"],
    }),
    createStaff: builder.mutation({
      query: (data) => ({
        url: "/auth/staff",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Auth"],
    }),
    editStaff: builder.mutation({
      query: ({ data, staffId }) => ({
        url: `/auth/staff/${staffId}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Auth"],
    }),
    createDoctor: builder.mutation({
      query: (data) => ({
        url: `/auth/doctor`,
        method: "POST",
        body: data,
      }),

      invalidatesTags: ["Auth"],
    }),
    editDoctor: builder.mutation({
      query: ({id,body}) => ({
        url: `/auth/doctor/${id}`,
        method: "PUT",
        body: body,
      }),
      invalidatesTags: ["Auth"],
    }),
    deletePatient: builder.mutation({
      query: (id) => ({
        url: `/auth/patients/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Auth"],
    }),
    deleteStaff: builder.mutation({
      query: (id) => ({
        url: `/auth/staff/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Auth"],
    }),
    deleteDoctor: builder.mutation({
      query: (id) => ({
        url: `/auth/doctor/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Auth"],
    }),
    createAdmin: builder.mutation({
      query: (data) => ({
        url: `/auth/register/admin`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Auth"],
    }),
    resetPassword: builder.mutation({
      query: (data) => ({
        url: "/auth/reset_password",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Auth"],
    }),
    getProfile: builder.query({
      query: () => '/auth/me',
      providesTags: ['Profile']
    }),
    profileUpdate: builder.mutation({
      query:(data) => ({
        url: '/auth/update-details',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ["Auth"],
    })
  }),
});

export const {
  usePatientAuthMutation,
  useCreateAdminMutation,
  useCreateDoctorMutation,
  useEditDoctorMutation,
  useCreateStaffMutation,
  useDeleteDoctorMutation,
  useDeletePatientMutation,
  useDeleteStaffMutation,
  useEditStaffMutation,
  useUpdatePatientMutation,
  useUserLoginMutation,
  useResetPasswordMutation,
  useGetProfileQuery,
  useProfileUpdateMutation,
} = authApi;
