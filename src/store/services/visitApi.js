import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import api from "../../api/api";

export const visitApi = createApi({
  reducerPath: "visitApi",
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
    getVisitsByPatientId: builder.query({
      query: (patientId) => `/visits/${patientId}`,
      providesTags: ["Auth"],
    }),
  }),
});

export const {useGetVisitsByPatientIdQuery  } = visitApi;
