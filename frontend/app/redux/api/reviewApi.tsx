import { baseApi } from "./baseApi"

export const reviewApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProjectReviews: builder.query<any[], string>({
      query: (projectId) => `/reviews/project/${projectId}`,
      transformResponse: (response: any) => response?.data?.reviews ?? [],
      providesTags: (result = []) => [
        { type: "Review", id: "LIST" },
        ...result.map((review) => ({ type: "Review" as const, id: review._id })),
      ],
    }),
    addReview: builder.mutation<any, { projectId: string; rating: number; comment: string }>({
      query: ({ projectId, rating, comment }) => ({
        url: `/reviews/project/${projectId}`,
        method: "POST",
        body: { rating, comment },
      }),
      invalidatesTags: [{ type: "Review", id: "LIST" }],
    }),
    deleteReview: builder.mutation<any, string>({
      query: (id) => ({
        url: `/reviews/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_r, _e, id) => [
        { type: "Review", id },
        { type: "Review", id: "LIST" },
      ],
    }),
    markHelpful: builder.mutation<any, string>({
      query: (id) => ({
        url: `/reviews/${id}/helpful`,
        method: "PATCH",
      }),
      invalidatesTags: (_r, _e, id) => [{ type: "Review", id }],
    }),
  }),
  overrideExisting: true,
})

export const {
  useGetProjectReviewsQuery,
  useAddReviewMutation,
  useDeleteReviewMutation,
  useMarkHelpfulMutation,
} = reviewApi
