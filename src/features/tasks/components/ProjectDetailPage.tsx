import { CheckCircle2, PencilLine, Plus, Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";

import { useAppDispatch } from "../../../app/hooks";
import { openTaskModal, setCurrentProject } from "../../../app/uiSlice";
import { Button } from "../../../components/ui/Button";
import { Card } from "../../../components/ui/Card";
import { EmptyState } from "../../../components/ui/EmptyState";
import { ErrorState } from "../../../components/ui/ErrorState";
import { Skeleton } from "../../../components/ui/Skeleton";
import { toApiError } from "../../../lib/api";
import type { ProjectStatus } from "../../../lib/types";
import { formatDate, formatRelativeDays } from "../../../lib/utils";
import {
  useGetProjectByIdQuery,
  useUpdateProjectMutation,
} from "../../projects/projectApi";
import { PriorityBadge, StatusBadge } from "../components/TaskBadges";
import { TaskModal } from "../components/TaskModal";
import { useTaskFilters } from "../hooks/useTaskFilters";
import {
  useDeleteTaskMutation,
  useGetProjectTasksQuery,
  useUpdateTaskStatusMutation,
} from "../taskApi";

export function ProjectDetailPage() {
  const dispatch = useAppDispatch();
  const { id: projectId = "" } = useParams();
  const [today] = useState(() => Date.now());
  const projectQuery = useGetProjectByIdQuery(projectId);
  const taskQuery = useGetProjectTasksQuery(projectId);
  const [updateProject, updateProjectState] = useUpdateProjectMutation();
  const [updateTaskStatus] = useUpdateTaskStatusMutation();
  const [deleteTask, deleteState] = useDeleteTaskMutation();
  const [projectStatusError, setProjectStatusError] = useState("");

  useEffect(() => {
    if (projectId) {
      dispatch(setCurrentProject(projectId));
    }
  }, [dispatch, projectId]);

  const { filters, assignees, filteredTasks, setAssignee, setStatus } =
    useTaskFilters(taskQuery.data);
  const boardSummary = useMemo(
    () => ({
      total: filteredTasks.length,
      done: filteredTasks.filter((task) => task.status === "done").length,
      highPriority: filteredTasks.filter((task) => task.priority === "high")
        .length,
      overdue: filteredTasks.filter(
        (task) =>
          new Date(task.dueDate).getTime() < today && task.status !== "done",
      ).length,
    }),
    [filteredTasks, today],
  );

  if (projectQuery.isLoading || taskQuery.isLoading) {
    return (
      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <Card className="space-y-4">
          <Skeleton className="h-8 w-1/3" />
          <Skeleton className="h-24 w-full" />
        </Card>
        <Card className="space-y-4">
          <Skeleton className="h-8 w-1/2" />
          <Skeleton className="h-32 w-full" />
        </Card>
      </div>
    );
  }

  if (projectQuery.isError) {
    return (
      <ErrorState
        title="Project unavailable"
        message={toApiError(projectQuery.error).error}
        actionLabel="Retry"
        onAction={projectQuery.refetch}
      />
    );
  }

  if (taskQuery.isError) {
    return (
      <ErrorState
        title="Tasks unavailable"
        message={toApiError(taskQuery.error).error}
        actionLabel="Retry"
        onAction={taskQuery.refetch}
      />
    );
  }

  const project = projectQuery.data;
  if (!project) {
    return (
      <ErrorState
        title="Project unavailable"
        message="We could not find that project."
        actionLabel="Back to projects"
        onAction={() => window.history.back()}
      />
    );
  }

  const currentProject = project;
  const tasks = filteredTasks;

  async function handleProjectStatusChange(nextStatus: ProjectStatus) {
    setProjectStatusError("");

    try {
      await updateProject({
        id: currentProject.id,
        body: { status: nextStatus },
      }).unwrap();
    } catch (error) {
      setProjectStatusError(toApiError(error).error);
    }
  }

  return (
    <div className="space-y-5 pb-10">
      <section className="grid items-stretch gap-5 xl:grid-cols-[1.15fr_0.85fr]">
        <Card className="bg-[linear-gradient(135deg,var(--color-primary),var(--color-primary-mid))] text-white">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/75">
                Project detail
              </p>
              <div className="space-y-3">
                <h2 className="text-white">{currentProject.name}</h2>
                <p className="max-w-2xl text-sm text-white/85 md:text-base">
                  {currentProject.description}
                </p>
              </div>
            </div>
            <div className="w-full max-w-xs rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
              <label className="flex flex-col gap-2 text-sm font-medium text-white">
                <span className="text-sm font-semibold">Project status</span>
                <div className="select-wrapper">
                  <select
                    className="min-h-12 w-full rounded-2xl border border-white/15 bg-white/95 px-4 py-3 text-sm font-medium text-[var(--color-text)] outline-none transition hover:border-[var(--color-primary-soft)] focus:border-[var(--color-primary-soft)] focus:ring-2 focus:ring-white/20"
                    value={currentProject.status}
                    onChange={(event) =>
                      handleProjectStatusChange(
                        event.target.value as ProjectStatus,
                      )
                    }
                    disabled={updateProjectState.isLoading}
                  >
                    <option value="planning">Planning</option>
                    <option value="active">Active</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              </label>
              <p className="mt-2 text-xs text-white/75">
                {updateProjectState.isLoading
                  ? "Saving status..."
                  : "Update the project phase directly from this workspace."}
              </p>
              {projectStatusError ? (
                <p className="mt-2 text-xs font-medium text-rose-100">
                  {projectStatusError}
                </p>
              ) : null}
            </div>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/15 bg-white/12 p-4 backdrop-blur">
              <p className="text-sm text-white/70">Total tasks</p>
              <p className="mt-2 text-3xl font-semibold">
                {currentProject.taskCount}
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/12 p-4 backdrop-blur">
              <p className="text-sm text-white/70">Completed</p>
              <p className="mt-2 text-3xl font-semibold">
                {currentProject.completedTaskCount}
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/12 p-4 backdrop-blur">
              <p className="text-sm text-white/70">Updated</p>
              <p className="mt-2 text-xl font-semibold">
                {formatDate(currentProject.updatedAt)}
              </p>
            </div>
          </div>
        </Card>

        <Card className="flex h-full flex-col">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <h3 className="text-[var(--color-text)]">Task controls</h3>
              <p className="text-sm text-[var(--color-muted)]">
                Filter the board and move work without waiting for a full
                refetch.
              </p>
            </div>
            <Button onClick={() => dispatch(openTaskModal({ projectId }))}>
              <Plus size={16} /> New task
            </Button>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm font-medium text-[var(--color-text)]">
              <span className="text-sm font-semibold">Status</span>
              <div className="select-wrapper">
                <select
                  className="min-h-12 w-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] px-4 py-3 text-sm text-[var(--color-text)] shadow-sm outline-none transition hover:border-[var(--color-primary-soft)] focus:border-[var(--color-primary-mid)] focus:ring-2 focus:ring-[var(--color-primary-soft)]/35"
                  value={filters.status}
                  onChange={(event) =>
                    setStatus(event.target.value as typeof filters.status)
                  }
                >
                  <option value="all">All statuses</option>
                  <option value="todo">To do</option>
                  <option value="in_progress">In progress</option>
                  <option value="done">Done</option>
                </select>
              </div>
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-[var(--color-text)]">
              <span className="text-sm font-semibold">Assignee</span>
              <div className="select-wrapper">
                <select
                  className="min-h-12 w-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] px-4 py-3 text-sm text-[var(--color-text)] shadow-sm outline-none transition hover:border-[var(--color-primary-soft)] focus:border-[var(--color-primary-mid)] focus:ring-2 focus:ring-[var(--color-primary-soft)]/35"
                  value={filters.assignee}
                  onChange={(event) => setAssignee(event.target.value)}
                >
                  {assignees.map((assignee) => (
                    <option key={assignee} value={assignee}>
                      {assignee === "all" ? "All assignees" : assignee}
                    </option>
                  ))}
                </select>
              </div>
            </label>
          </div>
        </Card>
      </section>

      <section className="space-y-5">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <Card className="bg-white/92">
            <p className="text-sm text-[var(--color-muted)]">Visible tasks</p>
            <p className="mt-2 text-3xl font-semibold text-[var(--color-text)]">
              {boardSummary.total}
            </p>
          </Card>
          <Card className="bg-white/92">
            <p className="text-sm text-[var(--color-muted)]">Done</p>
            <p className="mt-2 text-3xl font-semibold text-[var(--color-text)]">
              {boardSummary.done}
            </p>
          </Card>
          <Card className="bg-white/92">
            <p className="text-sm text-[var(--color-muted)]">High priority</p>
            <p className="mt-2 text-3xl font-semibold text-[var(--color-text)]">
              {boardSummary.highPriority}
            </p>
          </Card>
          <Card className="bg-white/92">
            <p className="text-sm text-[var(--color-muted)]">Overdue</p>
            <p className="mt-2 text-3xl font-semibold text-[var(--color-text)]">
              {boardSummary.overdue}
            </p>
          </Card>
        </div>

        <div className="space-y-1">
          <div>
            <h2 className="text-[var(--color-text)]">Task board</h2>
            <p className="text-sm text-[var(--color-muted)]">
              Focused, visible work with live optimistic updates.
            </p>
          </div>
        </div>

        {tasks.length === 0 ? (
          <EmptyState
            title="No tasks match these filters"
            message="Adjust the filters or create a task to get this project moving."
            actionLabel="Create task"
            onAction={() => dispatch(openTaskModal({ projectId }))}
          />
        ) : (
          <div className="grid gap-5 xl:grid-cols-2">
            {tasks.map((task) => (
              <Card
                key={task.id}
                className="space-y-6 bg-white/95 hover:-translate-y-0.5 hover:border-[var(--color-primary-soft)] hover:shadow-[0_24px_56px_-36px_rgba(34,84,61,0.28)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <StatusBadge status={task.status} />
                      <PriorityBadge priority={task.priority} />
                    </div>
                    <h3 className="text-[var(--color-text)]">{task.title}</h3>
                    <p className="text-sm text-[var(--color-muted)]">
                      {task.description}
                    </p>
                  </div>
                  <button
                    className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] p-3 text-[var(--color-primary)] transition hover:border-[var(--color-primary-soft)] hover:bg-white"
                    type="button"
                    onClick={() =>
                      updateTaskStatus({
                        id: task.id,
                        projectId,
                        status: task.status === "done" ? "in_progress" : "done",
                      })
                    }
                    aria-label="Toggle task completion"
                  >
                    <CheckCircle2 size={18} />
                  </button>
                </div>

                <div className="grid gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4 text-sm text-[var(--color-muted)] sm:grid-cols-3">
                  <div>
                    <p>Assignee</p>
                    <p className="mt-1 font-semibold text-[var(--color-text)]">
                      {task.assignee}
                    </p>
                  </div>
                  <div>
                    <p>Due date</p>
                    <p className="mt-1 font-semibold text-[var(--color-text)]">
                      {formatDate(task.dueDate)}
                    </p>
                  </div>
                  <div>
                    <p>Timeline</p>
                    <p className="mt-1 font-semibold text-[var(--color-text)]">
                      {formatRelativeDays(task.dueDate)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-[var(--color-muted)]">
                    Updated {formatDate(task.updatedAt)}
                  </p>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="tertiary"
                      onClick={() =>
                        dispatch(openTaskModal({ projectId, task }))
                      }
                    >
                      <PencilLine size={14} /> Edit
                    </Button>
                    <Button
                      variant="danger"
                      loading={
                        deleteState.isLoading &&
                        deleteState.originalArgs?.id === task.id
                      }
                      onClick={() => deleteTask({ id: task.id, projectId })}
                    >
                      <Trash2 size={14} /> Delete
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>
      <TaskModal />
    </div>
  );
}
