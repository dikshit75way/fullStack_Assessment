import { baseApi } from "./baseApi"
import type { IReview } from "@/app/types/review"
import type { ApiResponse } from "@/app/types/api"

export const reviewApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProjectReviews: builder.query<IReview[], string>({
      query: (projectId) => `/reviews/project/${projectId}`,
      transformResponse: (response: ApiResponse<IReview[]>) => response.data || [],
      providesTags: (result = [], error, projectId) => [
        { type: "Review", id: `LIST_${projectId}` },
        ...result.map((review) => ({
          type: "Review" as const,
          id: review._id,
        })),
      ],
    }),
    addReview: builder.mutation<ApiResponse<IReview>, { projectId: string; rating: number; comment: string }>({
      query: ({ projectId, rating, comment }) => ({
        url: `/reviews/project/${projectId}`,
        method: "POST",
        body: { rating, comment },
      }),
      invalidatesTags: (result, error, { projectId }) => [{ type: "Review", id: `LIST_${projectId}` }],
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
