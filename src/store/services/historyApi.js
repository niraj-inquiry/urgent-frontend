import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import api from "../../api/api";

export const historyApi = createApi({
  reducerPath: "historyApi",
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
    getAllMedicalRecord: builder.query({
      query: (patientId) => ({
        url: `/history/med/${patientId}`,
        method: "GET",
      }),
    }),
  }),
});

export const {useGetAllMedicalRecordQuery} = historyApi;
