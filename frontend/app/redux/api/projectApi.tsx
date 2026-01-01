import { baseApi } from "./baseApi"
import type { Project } from "@/app/types/projects"
import type { ApiResponse } from "@/app/types/api"

export const projectApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProjects: builder.query<ApiResponse<Project[]>, void>({
      query: () => "/projects",
      providesTags: ["Project"],
    }),
    getProjectDetails: builder.query<ApiResponse<{ project: Project; modules: any[] }>, string>({
      query: (id) => `/projects/${id}`,
      providesTags: ["Project"],
    }),
    createProject: builder.mutation<ApiResponse<Project>, FormData>({
      query: (formData) => ({
        url: "/projects",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Project"],
    }),
    publishProject: builder.mutation<ApiResponse<Project>, string>({
      query: (id) => ({
        url: `/projects/${id}/publish`,
        method: "PATCH",
      }),
      invalidatesTags: ["Project"],
    }),
    downloadProject: builder.query<ApiResponse<string>, string>({
      query: (projectId) => `/projects/${projectId}/download`,
    }),
    addModule: builder.mutation<ApiResponse<{ _id: string; name: string; description: string }>, { projectId: string; name: string; description: string }>({
      query: (body) => ({
        url: "/modules",
        method: "POST",
        body,
      }),
      invalidatesTags: (result, error, { projectId }) => [{ type: "Project", id: projectId }],
    }),
    deleteModule: builder.mutation<ApiResponse<{ message: string }>, string>({
      query: (id) => ({
        url: `/modules/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Project"],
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
  useAddModuleMutation,
  useDeleteModuleMutation,
} = projectApi
