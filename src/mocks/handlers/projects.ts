import { http, HttpResponse } from 'msw'

import type { Project } from '../../lib/types'
import { currentUser, projects, setProjects, setTasks, tasks } from './data'
import { isAuthed, notFound, recalculateProjects, unauthorized, validationFailed, withDelay } from './shared'

export const projectHandlers = [
  http.get('http://localhost:4000/projects', async ({ request }) => {
    await withDelay()
    if (!isAuthed(request)) return unauthorized()
    recalculateProjects()
    return HttpResponse.json(projects, { status: 200 })
  }),

  http.post('http://localhost:4000/projects', async ({ request }) => {
    await withDelay()
    if (!isAuthed(request)) return unauthorized()
    const body = (await request.json()) as { name?: string; description?: string }

    if (!body.name?.trim() || !body.description?.trim()) {
      return validationFailed({
        ...(body.name?.trim() ? {} : { name: 'Project name is required' }),
        ...(body.description?.trim() ? {} : { description: 'Project summary is required' }),
      })
    }

    const project: Project = {
      id: `project-${crypto.randomUUID()}`,
      name: body.name,
      description: body.description,
      status: 'planning',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      taskCount: 0,
      completedTaskCount: 0,
      members: [currentUser.name],
    }

    setProjects([project, ...projects])
    return HttpResponse.json(project, { status: 201 })
  }),

  http.get('http://localhost:4000/projects/:id', async ({ params, request }) => {
    await withDelay()
    if (!isAuthed(request)) return unauthorized()
    const project = projects.find((item) => item.id === params.id)
    if (!project) return notFound()
    return HttpResponse.json(project, { status: 200 })
  }),

  http.patch('http://localhost:4000/projects/:id', async ({ params, request }) => {
    await withDelay()
    if (!isAuthed(request)) return unauthorized()
    const body = (await request.json()) as Partial<Project>
    const index = projects.findIndex((item) => item.id === params.id)
    if (index === -1) return notFound()
    const nextProjects = [...projects]
    nextProjects[index] = { ...nextProjects[index], ...body, updatedAt: new Date().toISOString() }
    setProjects(nextProjects)
    return HttpResponse.json(nextProjects[index], { status: 200 })
  }),

  http.delete('http://localhost:4000/projects/:id', async ({ params, request }) => {
    await withDelay()
    if (!isAuthed(request)) return unauthorized()
    const exists = projects.some((item) => item.id === params.id)
    if (!exists) return notFound()
    setProjects(projects.filter((item) => item.id !== params.id))
    setTasks(tasks.filter((task) => task.projectId !== params.id))
    return HttpResponse.json({ success: true }, { status: 200 })
  }),
]
