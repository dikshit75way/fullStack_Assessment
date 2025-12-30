import { baseApi } from "./baseApi"

export const purchaseApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    buyProject: builder.mutation<any, string>({
      query: (projectId) => ({
        url: `/purchase/buy/${projectId}`,
        method: "POST",
      }),
      invalidatesTags: ["Purchase"],
    }),
    hasPurchased: builder.query<boolean, string>({
      query: (projectId) => `/purchase/${projectId}/has-purchased`,
      providesTags: ["Purchase"],
    }),
    getPurchaseHistory: builder.query<any[], void>({
      query: () => `/purchase/history`,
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
