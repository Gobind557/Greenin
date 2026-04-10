import { http, HttpResponse } from 'msw'

import type { Task } from '../../lib/types'
import { projects, setTasks, tasks } from './data'
import { forbidden, isAuthed, notFound, recalculateProjects, touchProject, unauthorized, validationFailed, withDelay } from './shared'

export const taskHandlers = [
  http.get('http://localhost:4000/projects/:id/tasks', async ({ params, request }) => {
    await withDelay()
    if (!isAuthed(request)) return unauthorized()
    const project = projects.find((item) => item.id === params.id)
    if (!project) return notFound()
    return HttpResponse.json(tasks.filter((task) => task.projectId === params.id), { status: 200 })
  }),

  http.post('http://localhost:4000/projects/:id/tasks', async ({ params, request }) => {
    await withDelay()
    if (!isAuthed(request)) return unauthorized()
    const project = projects.find((item) => item.id === params.id)
    if (!project) return notFound()

    const body = (await request.json()) as Partial<Task>
    const fields: Record<string, string> = {}
    if (!body.title?.trim()) fields.title = 'Title is required'
    if (!body.assignee?.trim()) fields.assignee = 'Assignee is required'
    if (!body.dueDate) fields.dueDate = 'Due date is required'
    if (Object.keys(fields).length > 0) return validationFailed(fields)
    if (body.assignee === 'Blocked User') return forbidden()

    const task: Task = {
      id: `task-${crypto.randomUUID()}`,
      projectId: params.id as string,
      title: body.title!,
      description: body.description ?? '',
      status: (body.status as Task['status']) ?? 'todo',
      priority: (body.priority as Task['priority']) ?? 'medium',
      assignee: body.assignee!,
      dueDate: body.dueDate!,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    setTasks([task, ...tasks])
    touchProject(params.id as string)
    recalculateProjects()
    return HttpResponse.json(task, { status: 201 })
  }),

  http.patch('http://localhost:4000/tasks/:id', async ({ params, request }) => {
    await withDelay()
    if (!isAuthed(request)) return unauthorized()
    const index = tasks.findIndex((item) => item.id === params.id)
    if (index === -1) return notFound()
    const body = (await request.json()) as Partial<Task>
    if (body.assignee === 'Blocked User') return forbidden()

    const nextTasks = [...tasks]
    nextTasks[index] = { ...nextTasks[index], ...body, updatedAt: new Date().toISOString() }
    setTasks(nextTasks)
    touchProject(nextTasks[index].projectId)
    recalculateProjects()
    return HttpResponse.json(nextTasks[index], { status: 200 })
  }),

  http.delete('http://localhost:4000/tasks/:id', async ({ params, request }) => {
    await withDelay()
    if (!isAuthed(request)) return unauthorized()
    const task = tasks.find((item) => item.id === params.id)
    if (!task) return notFound()
    setTasks(tasks.filter((item) => item.id !== params.id))
    touchProject(task.projectId)
    recalculateProjects()
    return HttpResponse.json({ success: true }, { status: 200 })
  }),
]
