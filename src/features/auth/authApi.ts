import { createApi } from '@reduxjs/toolkit/query/react'

import { apiBaseQuery } from '../../lib/api'
import type { AuthFormValues, AuthResponse } from '../../lib/types'

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: apiBaseQuery,
  endpoints: (builder) => ({
    login: builder.mutation<AuthResponse, AuthFormValues>({
      query: (body) => ({
        url: '/auth/login',
        method: 'POST',
        body,
      }),
    }),
    register: builder.mutation<AuthResponse, Required<AuthFormValues>>({
      query: (body) => ({
        url: '/auth/register',
        method: 'POST',
        body,
      }),
    }),
  }),
})

export const { useLoginMutation, useRegisterMutation } = authApi
