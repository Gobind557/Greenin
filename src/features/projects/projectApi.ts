import { createApi } from '@reduxjs/toolkit/query/react'

import { apiBaseQuery } from '../../lib/api'
import type { Project, ProjectFormValues, ProjectUpdateValues } from '../../lib/types'

export const projectApi = createApi({
  reducerPath: 'projectApi',
  baseQuery: apiBaseQuery,
  tagTypes: ['Project'],
  endpoints: (builder) => ({
    getProjects: builder.query<Project[], void>({
      query: () => '/projects',
      providesTags: (result) =>
        result
          ? [
              ...result.map((project) => ({ type: 'Project' as const, id: project.id })),
              { type: 'Project' as const, id: 'LIST' },
            ]
          : [{ type: 'Project' as const, id: 'LIST' }],
    }),
    createProject: builder.mutation<Project, ProjectFormValues>({
      query: (body) => ({
        url: '/projects',
        method: 'POST',
        body,
      }),
      invalidatesTags: [{ type: 'Project', id: 'LIST' }],
    }),
    getProjectById: builder.query<Project, string>({
      query: (id) => `/projects/${id}`,
      providesTags: (_, __, id) => [{ type: 'Project', id }],
    }),
    updateProject: builder.mutation<Project, { id: string; body: ProjectUpdateValues }>({
      query: ({ id, body }) => ({
        url: `/projects/${id}`,
        method: 'PATCH',
        body,
      }),
      invalidatesTags: (_, __, arg) => [{ type: 'Project', id: arg.id }, { type: 'Project', id: 'LIST' }],
    }),
    deleteProject: builder.mutation<{ success: boolean }, string>({
      query: (id) => ({
        url: `/projects/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (_, __, id) => [{ type: 'Project', id }, { type: 'Project', id: 'LIST' }],
    }),
  }),
})

export const {
  useGetProjectsQuery,
  useCreateProjectMutation,
  useGetProjectByIdQuery,
  useUpdateProjectMutation,
  useDeleteProjectMutation,
} = projectApi
