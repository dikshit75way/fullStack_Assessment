import { baseApi } from "./baseApi"
import type { AuthResponse, LoginRequest, SignupRequest } from "../../types/auth"

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<AuthResponse, LoginRequest>({
      query: (body) => ({
        url: "/auth/login",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Auth"],
    }),
    signup: builder.mutation<AuthResponse, SignupRequest>({
      query: (body) => ({
        url: "/auth/register",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Auth"],
    }),
    getMe: builder.query<AuthResponse["user"], void>({
      query: () => "/users/me",
      providesTags: ["Auth"],
    }),
    logout: builder.mutation<void, void>({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
      invalidatesTags: ["Auth"],
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled
          // We can import logout from slice here if needed, or rely on the component calling it.
          // Better: dispatch logout action here.
          // However, importing slice might cause circular dependency if slice imports api.
          // Let's stick to component doing the dispatch for now, OR do it here if possible.
          localStorage.removeItem("accessToken")
          localStorage.removeItem("refreshToken")
        } catch { }
      },
    }),
  }),
  overrideExisting: true,
})

export const {
  useLoginMutation,
  useSignupMutation,
  useGetMeQuery,
  useLogoutMutation,
} = authApi
