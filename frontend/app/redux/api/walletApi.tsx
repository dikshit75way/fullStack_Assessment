import { baseApi } from "./baseApi"
import type { ITransaction } from "@/app/types/wallet"
import type { ApiResponse } from "@/app/types/api"
import type { IReview } from "@/app/types/review"

export const walletApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getWalletHistory: builder.query<ITransaction[], void>({
      query: () => "/wallet/history",
      transformResponse: (response: ApiResponse<ITransaction[]>) => response.data || [],
    }),
    withdrawFunds: builder.mutation<ApiResponse<ITransaction>, { amount: number }>({
      query: (body) => ({
        url: "/wallet/withdraw",
        method: "POST",
        body,
      }),
    }),
  }),
})

export const { useGetWalletHistoryQuery, useWithdrawFundsMutation } = walletApi
