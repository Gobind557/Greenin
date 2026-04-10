import { http, HttpResponse } from 'msw'

import { setCurrentUser } from './data'
import { sessionResponse, validationFailed, withDelay } from './shared'

export const authHandlers = [
  http.post('http://localhost:4000/auth/login', async ({ request }) => {
    await withDelay()
    const body = (await request.json()) as { email?: string; password?: string }

    if (!body.email || !body.password) {
      return validationFailed({
        ...(body.email ? {} : { email: 'Email is required' }),
        ...(body.password ? {} : { password: 'Password is required' }),
      })
    }

    if (body.email !== sessionResponse().user.email || body.password !== 'password123') {
      return HttpResponse.json({ error: 'unauthorized' }, { status: 401 })
    }

    return HttpResponse.json(sessionResponse(), { status: 200 })
  }),

  http.post('http://localhost:4000/auth/register', async ({ request }) => {
    await withDelay()
    const body = (await request.json()) as { name?: string; email?: string; password?: string }
    const fields: Record<string, string> = {}

    if (!body.name?.trim()) fields.name = 'Name is required'
    if (!body.email?.trim()) fields.email = 'Email is required'
    if (!body.password?.trim()) fields.password = 'Password is required'
    if (body.password && body.password.length < 8) fields.password = 'Password must be at least 8 characters'

    if (Object.keys(fields).length > 0) {
      return validationFailed(fields)
    }

    setCurrentUser({
      id: 'user-1',
      name: body.name!,
      email: body.email!,
    })

    return HttpResponse.json(sessionResponse(), { status: 201 })
  }),
]
