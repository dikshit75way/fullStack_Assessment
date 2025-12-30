import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

// ✅ Common base API for all endpoints
export const baseApi = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:4000/api",
    credentials: "include",
    prepareHeaders: (headers) => {
      if (typeof window !== "undefined") {
        const token = localStorage.getItem("accessToken")
        if (token) headers.set("authorization", `Bearer ${token}`)
      }
      return headers
    },
  }),
  tagTypes: ["Auth", "Project", "Purchase", "Review"], // common tags
  endpoints: () => ({}), // will be extended
})
