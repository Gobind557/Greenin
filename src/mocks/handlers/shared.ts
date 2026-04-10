import { HttpResponse, delay } from 'msw'

import type { AuthResponse, Project } from '../../lib/types'
import { currentUser, projects, tasks, validToken, setProjects } from './data'

export async function withDelay() {
  await delay(Math.floor(Math.random() * 500) + 300)
}

export function unauthorized() {
  return HttpResponse.json({ error: 'unauthorized' }, { status: 401 })
}

export function forbidden() {
  return HttpResponse.json({ error: 'forbidden' }, { status: 403 })
}

export function notFound() {
  return HttpResponse.json({ error: 'not found' }, { status: 404 })
}

export function validationFailed(fields: Record<string, string>) {
  return HttpResponse.json({ error: 'validation failed', fields }, { status: 400 })
}

export function isAuthed(request: Request) {
  return request.headers.get('Authorization') === `Bearer ${validToken}`
}

export function sessionResponse(): AuthResponse {
  return { token: validToken, user: currentUser }
}

export function recalculateProjects() {
  const nextProjects = projects.map((project) => {
    const projectTasks = tasks.filter((task) => task.projectId === project.id)
    return {
      ...project,
      taskCount: projectTasks.length,
      completedTaskCount: projectTasks.filter((task) => task.status === 'done').length,
    }
  })

  setProjects(nextProjects)
}

export function touchProject(projectId: string) {
  setProjects(
    projects.map((project: Project) =>
      project.id === projectId ? { ...project, updatedAt: new Date().toISOString() } : project,
    ),
  )
}
