import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import api from "../../api/api";

export const petmedicationApi = createApi({
  reducerPath: "petmedicationApi",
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
    createPetMedication: builder.mutation({
      query: (data) => ({
        url: `/petMedication`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Auth"],
    }),
    updatePetMedication: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/petMedication/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Auth"],
    }),
    getAllPetMedications: builder.query({
      query: () => `/petMedication`,
      providesTags: ["Auth"],
    }),
    getPetMedicationById: builder.query({        //by parent id
      query: (id) => `/petMedication/${id}`,
      providesTags: ["Auth"],
    }),
    getPetMedicationByActualId: builder.query({
      query: (id) => `/petMedication/byid/${id}`,
      providesTags: ["Auth"],
    }),
    deletePetMedication: builder.mutation({
      query: (id) => ({
        url: `/petMedication/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Auth"],
    }),
  }),
});

export const {
	useCreatePetMedicationMutation,
	useDeletePetMedicationMutation,
	useGetAllPetMedicationsQuery,
	useGetPetMedicationByIdQuery,
  useGetPetMedicationByActualIdQuery,
	useUpdatePetMedicationMutation,
	
} = petmedicationApi;
