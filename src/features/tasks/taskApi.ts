import { createApi } from '@reduxjs/toolkit/query/react'

import { apiBaseQuery } from '../../lib/api'
import type { Task, TaskFormValues, TaskStatus } from '../../lib/types'

export const taskApi = createApi({
  reducerPath: 'taskApi',
  baseQuery: apiBaseQuery,
  tagTypes: ['Task'],
  endpoints: (builder) => ({
    getProjectTasks: builder.query<Task[], string>({
      query: (projectId) => `/projects/${projectId}/tasks`,
      providesTags: (result, _, projectId) =>
        result
          ? [
              ...result.map((task) => ({ type: 'Task' as const, id: task.id })),
              { type: 'Task' as const, id: `PROJECT-${projectId}` },
            ]
          : [{ type: 'Task' as const, id: `PROJECT-${projectId}` }],
    }),
    createTask: builder.mutation<Task, { projectId: string; body: TaskFormValues }>({
      query: ({ projectId, body }) => ({
        url: `/projects/${projectId}/tasks`,
        method: 'POST',
        body,
      }),
      invalidatesTags: (_, __, arg) => [{ type: 'Task', id: `PROJECT-${arg.projectId}` }],
    }),
    updateTask: builder.mutation<Task, { id: string; projectId: string; body: Partial<TaskFormValues>; optimistic?: boolean }>({
      query: ({ id, body }) => ({
        url: `/tasks/${id}`,
        method: 'PATCH',
        body,
      }),
      async onQueryStarted({ id, projectId, body }, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          taskApi.util.updateQueryData('getProjectTasks', projectId, (draft) => {
            const task = draft.find((item) => item.id === id)
            if (task) {
              Object.assign(task, body, { updatedAt: new Date().toISOString() })
            }
          }),
        )

        try {
          await queryFulfilled
        } catch {
          patchResult.undo()
        }
      },
      invalidatesTags: (_, __, arg) => [{ type: 'Task', id: arg.id }, { type: 'Task', id: `PROJECT-${arg.projectId}` }],
    }),
    updateTaskStatus: builder.mutation<Task, { id: string; projectId: string; status: TaskStatus }>({
      query: ({ id, status }) => ({
        url: `/tasks/${id}`,
        method: 'PATCH',
        body: { status },
      }),
      async onQueryStarted({ id, projectId, status }, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          taskApi.util.updateQueryData('getProjectTasks', projectId, (draft) => {
            const task = draft.find((item) => item.id === id)
            if (task) {
              task.status = status
              task.updatedAt = new Date().toISOString()
            }
          }),
        )

        try {
          await queryFulfilled
        } catch {
          patchResult.undo()
        }
      },
      invalidatesTags: (_, __, arg) => [{ type: 'Task', id: arg.id }, { type: 'Task', id: `PROJECT-${arg.projectId}` }],
    }),
    deleteTask: builder.mutation<{ success: boolean }, { id: string; projectId: string }>({
      query: ({ id }) => ({
        url: `/tasks/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (_, __, arg) => [{ type: 'Task', id: arg.id }, { type: 'Task', id: `PROJECT-${arg.projectId}` }],
    }),
  }),
})

export const {
  useGetProjectTasksQuery,
  useCreateTaskMutation,
  useUpdateTaskMutation,
  useUpdateTaskStatusMutation,
  useDeleteTaskMutation,
} = taskApi
