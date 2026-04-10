import { useMemo } from 'react'

import { useAppDispatch, useAppSelector } from '../../../app/hooks'
import { setTaskAssigneeFilter, setTaskStatusFilter } from '../../../app/uiSlice'
import type { Task } from '../../../lib/types'

export function useTaskFilters(tasks: Task[] | undefined) {
  const dispatch = useAppDispatch()
  const filters = useAppSelector((state) => state.ui.taskFilters)

  const assignees = useMemo(() => {
    const values = new Set(tasks?.map((task) => task.assignee) ?? [])
    return ['all', ...Array.from(values)]
  }, [tasks])

  const filteredTasks = useMemo(() => {
    return (tasks ?? []).filter((task) => {
      const statusMatch = filters.status === 'all' || task.status === filters.status
      const assigneeMatch = filters.assignee === 'all' || task.assignee === filters.assignee
      return statusMatch && assigneeMatch
    })
  }, [filters.assignee, filters.status, tasks])

  return {
    filters,
    assignees,
    filteredTasks,
    setStatus: (value: typeof filters.status) => dispatch(setTaskStatusFilter(value)),
    setAssignee: (value: string) => dispatch(setTaskAssigneeFilter(value)),
  }
}
