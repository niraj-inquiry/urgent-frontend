import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import api from "../../api/api";

export const patientApi = createApi({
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
  tagTypes: ["Patient"],
  endpoints: (builder) => ({
    getAllPatients: builder.query({
      query: () => `/patients`,
      providesTags: ["Auth"],
    }),
    getPatientById: builder.query({
      query: (id) => `/patients/${id}`,
      providesTags: ["Auth"],
    }),
  }),
});

export const {
	useGetAllPatientsQuery,
	useGetPatientByIdQuery
} = patientApi;
