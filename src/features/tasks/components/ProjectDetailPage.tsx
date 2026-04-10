import { CheckCircle2, PencilLine, Plus, Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'

import { useAppDispatch } from '../../../app/hooks'
import { openTaskModal } from '../../../app/uiSlice'
import { Button } from '../../../components/ui/Button'
import { Card } from '../../../components/ui/Card'
import { EmptyState } from '../../../components/ui/EmptyState'
import { ErrorState } from '../../../components/ui/ErrorState'
import { Skeleton } from '../../../components/ui/Skeleton'
import { toApiError } from '../../../lib/api'
import { formatDate, formatRelativeDays } from '../../../lib/utils'
import { useGetProjectByIdQuery } from '../../projects/projectApi'
import { PriorityBadge, StatusBadge } from '../components/TaskBadges'
import { TaskModal } from '../components/TaskModal'
import { useTaskFilters } from '../hooks/useTaskFilters'
import { useDeleteTaskMutation, useGetProjectTasksQuery, useUpdateTaskStatusMutation } from '../taskApi'

export function ProjectDetailPage() {
  const dispatch = useAppDispatch()
  const { id: projectId = '' } = useParams()
  const [today] = useState(() => Date.now())
  const projectQuery = useGetProjectByIdQuery(projectId)
  const taskQuery = useGetProjectTasksQuery(projectId)
  const [updateTaskStatus] = useUpdateTaskStatusMutation()
  const [deleteTask, deleteState] = useDeleteTaskMutation()

  const { filters, assignees, filteredTasks, setAssignee, setStatus } = useTaskFilters(taskQuery.data)
  const boardSummary = useMemo(() => ({
    total: filteredTasks.length,
    done: filteredTasks.filter((task) => task.status === 'done').length,
    highPriority: filteredTasks.filter((task) => task.priority === 'high').length,
    overdue: filteredTasks.filter((task) => new Date(task.dueDate).getTime() < today && task.status !== 'done').length,
  }), [filteredTasks, today])

  if (projectQuery.isLoading || taskQuery.isLoading) {
    return (
      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <Card className="space-y-4"><Skeleton className="h-8 w-1/3" /><Skeleton className="h-24 w-full" /></Card>
        <Card className="space-y-4"><Skeleton className="h-8 w-1/2" /><Skeleton className="h-32 w-full" /></Card>
      </div>
    )
  }

  if (projectQuery.isError) {
    return <ErrorState title="Project unavailable" message={toApiError(projectQuery.error).error} actionLabel="Retry" onAction={projectQuery.refetch} />
  }

  if (taskQuery.isError) {
    return <ErrorState title="Tasks unavailable" message={toApiError(taskQuery.error).error} actionLabel="Retry" onAction={taskQuery.refetch} />
  }

  const project = projectQuery.data
  if (!project) {
    return <ErrorState title="Project unavailable" message="We could not find that project." actionLabel="Back to projects" onAction={() => window.history.back()} />
  }

  const tasks = filteredTasks

  return (
    <div className="space-y-6 pb-10">
      <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <Card className="bg-[linear-gradient(135deg,rgba(46,125,50,0.96),rgba(129,199,132,0.9))] text-white">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/75">Project detail</p>
          <div className="mt-4 space-y-3">
            <h2 className="text-3xl font-semibold">{project.name}</h2>
            <p className="max-w-2xl text-sm text-white/85 md:text-base">{project.description}</p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-white/12 p-4 backdrop-blur">
              <p className="text-sm text-white/70">Total tasks</p>
              <p className="mt-2 text-3xl font-semibold">{project.taskCount}</p>
            </div>
            <div className="rounded-2xl bg-white/12 p-4 backdrop-blur">
              <p className="text-sm text-white/70">Completed</p>
              <p className="mt-2 text-3xl font-semibold">{project.completedTaskCount}</p>
            </div>
            <div className="rounded-2xl bg-white/12 p-4 backdrop-blur">
              <p className="text-sm text-white/70">Updated</p>
              <p className="mt-2 text-xl font-semibold">{formatDate(project.updatedAt)}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-semibold text-[var(--color-text)]">Task controls</h3>
              <p className="text-sm text-[var(--color-muted)]">Filter the board and move work without waiting for a full refetch.</p>
            </div>
            <Button onClick={() => dispatch(openTaskModal({ projectId }))}><Plus size={16} /> New task</Button>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm font-medium text-[var(--color-text)]">
              <span>Status</span>
              <select className="rounded-2xl border border-emerald-100 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100" value={filters.status} onChange={(event) => setStatus(event.target.value as typeof filters.status)}>
                <option value="all">All statuses</option>
                <option value="todo">To do</option>
                <option value="in_progress">In progress</option>
                <option value="done">Done</option>
              </select>
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-[var(--color-text)]">
              <span>Assignee</span>
              <select className="rounded-2xl border border-emerald-100 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100" value={filters.assignee} onChange={(event) => setAssignee(event.target.value)}>
                {assignees.map((assignee) => <option key={assignee} value={assignee}>{assignee === 'all' ? 'All assignees' : assignee}</option>)}
              </select>
            </label>
          </div>
        </Card>
      </section>

      <section className="space-y-4">
        <div className="grid gap-4 md:grid-cols-4">
          <Card className="bg-white/85">
            <p className="text-sm text-[var(--color-muted)]">Visible tasks</p>
            <p className="mt-2 text-3xl font-semibold text-[var(--color-text)]">{boardSummary.total}</p>
          </Card>
          <Card className="bg-white/85">
            <p className="text-sm text-[var(--color-muted)]">Done</p>
            <p className="mt-2 text-3xl font-semibold text-[var(--color-text)]">{boardSummary.done}</p>
          </Card>
          <Card className="bg-white/85">
            <p className="text-sm text-[var(--color-muted)]">High priority</p>
            <p className="mt-2 text-3xl font-semibold text-[var(--color-text)]">{boardSummary.highPriority}</p>
          </Card>
          <Card className="bg-white/85">
            <p className="text-sm text-[var(--color-muted)]">Overdue</p>
            <p className="mt-2 text-3xl font-semibold text-[var(--color-text)]">{boardSummary.overdue}</p>
          </Card>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-[var(--color-text)]">Task board</h2>
            <p className="text-sm text-[var(--color-muted)]">Focused, visible work with live optimistic updates.</p>
          </div>
        </div>

        {tasks.length === 0 ? (
          <EmptyState title="No tasks match these filters" message="Adjust the filters or create a task to get this project moving." actionLabel="Create task" onAction={() => dispatch(openTaskModal({ projectId }))} />
        ) : (
          <div className="grid gap-4 xl:grid-cols-2">
            {tasks.map((task) => (
              <Card key={task.id} className="space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <StatusBadge status={task.status} />
                      <PriorityBadge priority={task.priority} />
                    </div>
                    <h3 className="mt-3 text-xl font-semibold text-[var(--color-text)]">{task.title}</h3>
                    <p className="mt-2 text-sm text-[var(--color-muted)]">{task.description}</p>
                  </div>
                  <button className="rounded-2xl bg-emerald-50 p-3 text-[var(--color-primary)] transition hover:bg-emerald-100" type="button" onClick={() => updateTaskStatus({ id: task.id, projectId, status: task.status === 'done' ? 'in_progress' : 'done' })} aria-label="Toggle task completion">
                    <CheckCircle2 size={18} />
                  </button>
                </div>

                <div className="grid gap-3 rounded-2xl bg-[var(--color-bg)] p-4 text-sm text-[var(--color-muted)] sm:grid-cols-3">
                  <div>
                    <p>Assignee</p>
                    <p className="mt-1 font-semibold text-[var(--color-text)]">{task.assignee}</p>
                  </div>
                  <div>
                    <p>Due date</p>
                    <p className="mt-1 font-semibold text-[var(--color-text)]">{formatDate(task.dueDate)}</p>
                  </div>
                  <div>
                    <p>Timeline</p>
                    <p className="mt-1 font-semibold text-[var(--color-text)]">{formatRelativeDays(task.dueDate)}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-[var(--color-muted)]">Updated {formatDate(task.updatedAt)}</p>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" onClick={() => dispatch(openTaskModal({ projectId, task }))}><PencilLine size={14} /> Edit</Button>
                    <Button variant="danger" loading={deleteState.isLoading && deleteState.originalArgs?.id === task.id} onClick={() => deleteTask({ id: task.id, projectId })}><Trash2 size={14} /> Delete</Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>
      <TaskModal />
    </div>
  )
}
