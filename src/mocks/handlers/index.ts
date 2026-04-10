import { http, HttpResponse, delay } from 'msw'

import type { AuthResponse, Project, Task, User } from '../../lib/types'

const validToken = 'mock-jwt-token'
const defaultUser: User = {
  id: 'user-1',
  name: 'Aarav Sharma',
  email: 'demo@taskflow.com',
}

let currentUser = { ...defaultUser }

let projects: Project[] = [
  {
    id: 'project-1',
    name: 'Greening India Tech Launch',
    description: 'Launch a polished green SaaS workspace that aligns brand, delivery, and stakeholder reporting.',
    status: 'active',
    createdAt: '2026-03-12T09:00:00.000Z',
    updatedAt: '2026-04-08T12:30:00.000Z',
    taskCount: 3,
    completedTaskCount: 1,
    members: ['Aarav Sharma', 'Priya Mehta', 'Rohan Iyer'],
  },
  {
    id: 'project-2',
    name: 'Sustainability Dashboard',
    description: 'Design KPI reporting for green operations, stakeholder dashboards, and monthly review loops.',
    status: 'planning',
    createdAt: '2026-03-28T08:00:00.000Z',
    updatedAt: '2026-04-09T10:15:00.000Z',
    taskCount: 2,
    completedTaskCount: 0,
    members: ['Aarav Sharma', 'Nisha Verma'],
  },
]

let tasks: Task[] = [
  {
    id: 'task-1',
    projectId: 'project-1',
    title: 'Finalize stakeholder launch checklist',
    description: 'Confirm launch assets, release messaging, and QA handoff for the green themed product rollout.',
    status: 'in_progress',
    priority: 'high',
    assignee: 'Priya Mehta',
    dueDate: '2026-04-12',
    createdAt: '2026-04-02T09:00:00.000Z',
    updatedAt: '2026-04-08T10:00:00.000Z',
  },
  {
    id: 'task-2',
    projectId: 'project-1',
    title: 'Polish onboarding empty states',
    description: 'Ensure first-time project owners see guided copy, clear actions, and friendly visual cues.',
    status: 'todo',
    priority: 'medium',
    assignee: 'Rohan Iyer',
    dueDate: '2026-04-14',
    createdAt: '2026-04-03T09:00:00.000Z',
    updatedAt: '2026-04-07T08:00:00.000Z',
  },
  {
    id: 'task-3',
    projectId: 'project-1',
    title: 'Ship analytics event map',
    description: 'Map task creation, status updates, and completion milestones for later product analytics.',
    status: 'done',
    priority: 'low',
    assignee: 'Aarav Sharma',
    dueDate: '2026-04-09',
    createdAt: '2026-04-01T09:00:00.000Z',
    updatedAt: '2026-04-09T16:00:00.000Z',
  },
  {
    id: 'task-4',
    projectId: 'project-2',
    title: 'Draft KPI metric dictionary',
    description: 'Define emissions, throughput, and quality metrics with stakeholder-friendly descriptions.',
    status: 'todo',
    priority: 'high',
    assignee: 'Nisha Verma',
    dueDate: '2026-04-20',
    createdAt: '2026-04-05T09:00:00.000Z',
    updatedAt: '2026-04-09T16:00:00.000Z',
  },
  {
    id: 'task-5',
    projectId: 'project-2',
    title: 'Review dashboard IA with founders',
    description: 'Validate information architecture and decision making flows before implementation starts.',
    status: 'in_progress',
    priority: 'medium',
    assignee: 'Aarav Sharma',
    dueDate: '2026-04-17',
    createdAt: '2026-04-06T09:00:00.000Z',
    updatedAt: '2026-04-10T07:30:00.000Z',
  },
]

async function withDelay() {
  await delay(Math.floor(Math.random() * 500) + 300)
}

function unauthorized() {
  return HttpResponse.json({ error: 'unauthorized' }, { status: 401 })
}

function forbidden() {
  return HttpResponse.json({ error: 'forbidden' }, { status: 403 })
}

function notFound() {
  return HttpResponse.json({ error: 'not found' }, { status: 404 })
}

function recalculateProjects() {
  projects = projects.map((project) => {
    const projectTasks = tasks.filter((task) => task.projectId === project.id)
    return {
      ...project,
      taskCount: projectTasks.length,
      completedTaskCount: projectTasks.filter((task) => task.status === 'done').length,
      updatedAt: project.updatedAt,
    }
  })
}

function isAuthed(request: Request) {
  return request.headers.get('Authorization') === `Bearer ${validToken}`
}

function validationFailed(fields: Record<string, string>) {
  return HttpResponse.json({ error: 'validation failed', fields }, { status: 400 })
}

function sessionResponse(): AuthResponse {
  return { token: validToken, user: currentUser }
}

export const handlers = [
  http.post('http://localhost:4000/auth/login', async ({ request }) => {
    await withDelay()
    const body = (await request.json()) as { email?: string; password?: string }

    if (!body.email || !body.password) {
      return validationFailed({
        ...(body.email ? {} : { email: 'Email is required' }),
        ...(body.password ? {} : { password: 'Password is required' }),
      })
    }

    if (body.email !== currentUser.email || body.password !== 'password123') {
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

    currentUser = {
      id: 'user-1',
      name: body.name!,
      email: body.email!,
    }

    return HttpResponse.json(sessionResponse(), { status: 201 })
  }),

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

    projects = [project, ...projects]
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
    projects[index] = { ...projects[index], ...body, updatedAt: new Date().toISOString() }
    return HttpResponse.json(projects[index], { status: 200 })
  }),

  http.delete('http://localhost:4000/projects/:id', async ({ params, request }) => {
    await withDelay()
    if (!isAuthed(request)) return unauthorized()
    const exists = projects.some((item) => item.id === params.id)
    if (!exists) return notFound()
    projects = projects.filter((item) => item.id !== params.id)
    tasks = tasks.filter((task) => task.projectId !== params.id)
    return HttpResponse.json({ success: true }, { status: 200 })
  }),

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

    tasks = [task, ...tasks]
    projects = projects.map((item) => item.id === params.id ? { ...item, updatedAt: new Date().toISOString() } : item)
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
    tasks[index] = { ...tasks[index], ...body, updatedAt: new Date().toISOString() }
    projects = projects.map((project) => project.id === tasks[index].projectId ? { ...project, updatedAt: new Date().toISOString() } : project)
    recalculateProjects()
    return HttpResponse.json(tasks[index], { status: 200 })
  }),

  http.delete('http://localhost:4000/tasks/:id', async ({ params, request }) => {
    await withDelay()
    if (!isAuthed(request)) return unauthorized()
    const task = tasks.find((item) => item.id === params.id)
    if (!task) return notFound()
    tasks = tasks.filter((item) => item.id !== params.id)
    projects = projects.map((project) => project.id === task.projectId ? { ...project, updatedAt: new Date().toISOString() } : project)
    recalculateProjects()
    return HttpResponse.json({ success: true }, { status: 200 })
  }),
]
