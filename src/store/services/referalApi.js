import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import api from "../../api/api";

export const referalApi = createApi({
  reducerPath: "referalApi",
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
    createReferral: builder.mutation({
      query: (data) => ({
        url: `/referral`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Auth"],
    }),
    getReferralByPatientId: builder.query({
      query: (patientId) => ({
						url: `/referral/${patientId}`,
							method:'GET'
      }),
      providesTags: ["Auth"],
    }),
  }),
});

export const { useCreateReferralMutation, useGetReferralByPatientIdQuery } = referalApi;
