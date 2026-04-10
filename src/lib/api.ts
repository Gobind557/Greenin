import { fetchBaseQuery } from '@reduxjs/toolkit/query/react'

import { getStoredToken } from './storage'
import type { ApiError } from './types'

export const apiBaseQuery = fetchBaseQuery({
  baseUrl: 'http://localhost:4000',
  prepareHeaders: (headers) => {
    const token = getStoredToken()
    if (token) {
      headers.set('Authorization', `Bearer ${token}`)
    }

    headers.set('Content-Type', 'application/json')
    return headers
  },
})

export function toApiError(error: unknown): ApiError {
  const fallback: ApiError = { error: 'Something went wrong. Please try again.' }

  if (typeof error === 'object' && error !== null && 'data' in error) {
    const data = (error as { data?: ApiError }).data
    if (data?.error) {
      return data
    }
  }

  return fallback
}
