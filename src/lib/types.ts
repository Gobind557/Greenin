export type TaskStatus = 'todo' | 'in_progress' | 'done'
export type TaskPriority = 'low' | 'medium' | 'high'
export type ProjectStatus = 'active' | 'planning' | 'completed'

export interface User {
  id: string
  name: string
  email: string
}

export interface AuthResponse {
  token: string
  user: User
}

export interface Project {
  id: string
  name: string
  description: string
  status: ProjectStatus
  createdAt: string
  updatedAt: string
  taskCount: number
  completedTaskCount: number
  members: string[]
}

export interface Task {
  id: string
  projectId: string
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority
  assignee: string
  dueDate: string
  createdAt: string
  updatedAt: string
}

export interface ApiError {
  error: string
  fields?: Record<string, string>
}

export interface AuthFormValues {
  name?: string
  email: string
  password: string
}

export interface ProjectFormValues {
  name: string
  description: string
}

export interface ProjectUpdateValues extends Partial<ProjectFormValues> {
  status?: ProjectStatus
}

export interface TaskFormValues {
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority
  assignee: string
  dueDate: string
}
