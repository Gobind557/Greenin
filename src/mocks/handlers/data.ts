import type { Project, Task, User } from '../../lib/types'

export const validToken = 'mock-jwt-token'

export const defaultUser: User = {
  id: 'user-1',
  name: 'Aarav Sharma',
  email: 'demo@taskflow.com',
}

export let currentUser = { ...defaultUser }

export let projects: Project[] = [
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

export let tasks: Task[] = [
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

export function setCurrentUser(nextUser: User) {
  currentUser = nextUser
}

export function setProjects(nextProjects: Project[]) {
  projects = nextProjects
}

export function setTasks(nextTasks: Task[]) {
  tasks = nextTasks
}
