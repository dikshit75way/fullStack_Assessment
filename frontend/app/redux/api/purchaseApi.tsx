import { baseApi } from "./baseApi"
import type { ApiResponse } from "@/app/types/api"

// We can define a simplified Purchase type if we don't need the full object yet, 
// or import it if it exists. For now using any for the Purchase object itself is okay if we don't have a type,
// but let's try to be specific for the array.
import type { Project } from "@/app/types/projects"

export interface IPurchase {
  _id: string
  buyerId: string
  projectId: Project | string // Populated or ID
  sellerId: string
  amount: number
  status: string
  createdAt: string
}

export const purchaseApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    buyProject: builder.mutation<ApiResponse<IPurchase>, string>({
      query: (projectId) => ({
        url: `/purchase/buy/${projectId}`,
        method: "POST",
        body: {}, // Assuming empty body is allowed or required
      }),
      invalidatesTags: ["Purchase"],
    }),
    hasPurchased: builder.query<ApiResponse<boolean>, string>({
      query: (projectId) => `/purchase/${projectId}/has-purchased`,
      providesTags: ["Purchase"],
    }),
    getPurchaseHistory: builder.query<IPurchase[], void>({
      query: () => `/purchase/history`,
      transformResponse: (response: ApiResponse<IPurchase[]>) => response.data || [],
      providesTags: ["Purchase"],
    }),
  }),
  overrideExisting: true,
})

export const {
  useBuyProjectMutation,
  useHasPurchasedQuery,
  useGetPurchaseHistoryQuery,
} = purchaseApi
