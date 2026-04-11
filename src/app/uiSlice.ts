import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

import { clearSession, getStoredToken, getStoredUser, persistSession } from '../lib/storage'
import type { AuthResponse, Task, TaskStatus, User } from '../lib/types'

interface TaskModalState {
  isOpen: boolean
  projectId: string | null
  task: Task | null
}

interface TaskFiltersState {
  status: TaskStatus | 'all'
  assignee: string
}

interface UiState {
  token: string | null
  user: User | null
  currentProjectId: string | null
  taskModal: TaskModalState
  taskFilters: TaskFiltersState
}

const initialState: UiState = {
  token: getStoredToken(),
  user: getStoredUser(),
  currentProjectId: null,
  taskModal: {
    isOpen: false,
    projectId: null,
    task: null,
  },
  taskFilters: {
    status: 'all',
    assignee: 'all',
  },
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setSession(state, action: PayloadAction<AuthResponse>) {
      state.token = action.payload.token
      state.user = action.payload.user
      persistSession(action.payload)
    },
    logout(state) {
      state.token = null
      state.user = null
      state.currentProjectId = null
      clearSession()
    },
    setCurrentProject(state, action: PayloadAction<string | null>) {
      state.currentProjectId = action.payload
    },
    openTaskModal(state, action: PayloadAction<{ projectId: string; task?: Task | null }>) {
      state.taskModal = {
        isOpen: true,
        projectId: action.payload.projectId,
        task: action.payload.task ?? null,
      }
    },
    closeTaskModal(state) {
      state.taskModal = {
        isOpen: false,
        projectId: null,
        task: null,
      }
    },
    setTaskStatusFilter(state, action: PayloadAction<TaskStatus | 'all'>) {
      state.taskFilters.status = action.payload
    },
    setTaskAssigneeFilter(state, action: PayloadAction<string>) {
      state.taskFilters.assignee = action.payload
    },
  },
})

export const {
  setSession,
  logout,
  setCurrentProject,
  openTaskModal,
  closeTaskModal,
  setTaskStatusFilter,
  setTaskAssigneeFilter,
} = uiSlice.actions

export const uiReducer = uiSlice.reducer
