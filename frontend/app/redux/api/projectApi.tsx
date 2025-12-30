import { baseApi } from "./baseApi"
import type { Project } from "@/app/types/projects"

export const projectApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProjects: builder.query<Project[], void>({
      query: () => "/projects",
      providesTags: ["Project"],
    }),
    getProjectDetails: builder.query<Project, string>({
      query: (id) => `/projects/${id}`,
      providesTags: ["Project"],
    }),
    createProject: builder.mutation<Project, FormData>({
      query: (formData) => ({
        url: "/projects",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Project"],
    }),
    publishProject: builder.mutation<Project, string>({
      query: (id) => ({
        url: `/projects/${id}/publish`,
        method: "PATCH",
      }),
      invalidatesTags: ["Project"],
    }),
    downloadProject: builder.query<{ data: string }, string>({
      query: (projectId) => `/projects/${projectId}/download`,
    }),
  }),
  overrideExisting: true,
})

export const {
  useGetProjectsQuery,
  useGetProjectDetailsQuery,
  useCreateProjectMutation,
  usePublishProjectMutation,
  useLazyDownloadProjectQuery,
} = projectApi
