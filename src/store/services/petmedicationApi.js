import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import api from "../../api/api"; // Base URL e.g. http://localhost:8000/api

export const petmedicationApi = createApi({
  reducerPath: "petmedicationApi",

  baseQuery: fetchBaseQuery({
    baseUrl: api,
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("accessToken");
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),

  tagTypes: ["Patient", "PetMedication"],

  endpoints: (builder) => ({
    // ✅ POST: Add multiple medications for a patient
    addPatientMedication: builder.mutation({
      query: (data) => ({
        url: `/patient_medication`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Patient"],
    }),

    // ✅ GET: Fetch all medications for a single patient
    getPatientMedicationByPatientId: builder.query({
      query: (patientId) => `/patient_medication/${patientId}`,
      providesTags: ["Patient"],
    }),

    // ✅ POST: Add a single pet medication (legacy or optional)
    createPetMedication: builder.mutation({
      query: (data) => ({
        url: `/petMedication`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["PetMedication"],
    }),

    // ✅ PUT: Update pet medication by ID
    updatePetMedication: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/petMedication/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["PetMedication"],
    }),

    // ✅ GET: Fetch all pet medications
    getAllPetMedications: builder.query({
      query: () => `/petMedication`,
      providesTags: ["PetMedication"],
    }),
<<<<<<< HEAD
    getPetMedicationById: builder.query({        //by parent id
=======

    // ✅ GET: Fetch pet medication by ID
    getPetMedicationById: builder.query({
>>>>>>> 0addf1dad9cd326d12061606bb2f1a8cf3966403
      query: (id) => `/petMedication/${id}`,
      providesTags: ["PetMedication"],
    }),
<<<<<<< HEAD
    getPetMedicationByActualId: builder.query({
      query: (id) => `/petMedication/byid/${id}`,
      providesTags: ["Auth"],
    }),
=======

    // ✅ DELETE: Delete pet medication by ID
>>>>>>> 0addf1dad9cd326d12061606bb2f1a8cf3966403
    deletePetMedication: builder.mutation({
      query: (id) => ({
        url: `/petMedication/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["PetMedication"],
    }),
  }),
});
export const {
<<<<<<< HEAD
	useCreatePetMedicationMutation,
	useDeletePetMedicationMutation,
	useGetAllPetMedicationsQuery,
	useGetPetMedicationByIdQuery,
  useGetPetMedicationByActualIdQuery,
	useUpdatePetMedicationMutation,
	
=======
  useAddPatientMedicationMutation,             // For submitting medications for a patient
  useGetPatientMedicationByPatientIdQuery,     // For fetching all medications of a specific patient

  useCreatePetMedicationMutation,              // Optional/legacy
  useUpdatePetMedicationMutation,
  useDeletePetMedicationMutation,
  useGetAllPetMedicationsQuery,
  useGetPetMedicationByIdQuery,
>>>>>>> 0addf1dad9cd326d12061606bb2f1a8cf3966403
} = petmedicationApi;

