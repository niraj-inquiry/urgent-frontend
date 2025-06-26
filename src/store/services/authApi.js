import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import api from "../../api/api";


export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: api,
    prepareHeaders: (headers, { getState }) => {
      const token = localStorage.getItem("token");
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["User"],
  endpoints: (builder) => ({
    userLogin: builder.mutation({
      query: (User) => ({
        url: "/login",
        method: "POST",
        body: User,
      }),
      invalidatesTags: ["User"],
    }),
  }),
});

export const { useUserLoginMutation } = authApi;
