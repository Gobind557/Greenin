import { useState, type FormEvent } from 'react'
import { ArrowRight, Folders, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Button } from '../../../components/ui/Button'
import { Card } from '../../../components/ui/Card'
import { EmptyState } from '../../../components/ui/EmptyState'
import { ErrorState } from '../../../components/ui/ErrorState'
import { Input } from '../../../components/ui/Input'
import { Skeleton } from '../../../components/ui/Skeleton'
import { toApiError } from '../../../lib/api'
import { formatDate } from '../../../lib/utils'
import type { ProjectFormValues } from '../../../lib/types'
import { useCreateProjectMutation, useGetProjectsQuery } from '../projectApi'

export function ProjectsPage() {
  const { data, isLoading, isError, error, refetch } = useGetProjectsQuery()
  const [createProject, createState] = useCreateProjectMutation()
  const [form, setForm] = useState<ProjectFormValues>({ name: '', description: '' })
  const [formError, setFormError] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields: Record<string, string> = {}
    if (!form.name.trim()) fields.name = 'Project name is required'
    if (!form.description.trim()) fields.description = 'Project summary is required'
    setFieldErrors(fields)
    if (Object.keys(fields).length > 0) return

    try {
      await createProject(form).unwrap()
      setForm({ name: '', description: '' })
      setFormError('')
      setFieldErrors({})
    } catch (mutationError) {
      const apiError = toApiError(mutationError)
      setFormError(apiError.error)
      setFieldErrors(apiError.fields ?? {})
    }
  }

  return (
    <div className="space-y-6 pb-10">
      <section className="grid gap-6 xl:grid-cols-[1.35fr_0.9fr]">
        <Card className="overflow-hidden bg-[linear-gradient(135deg,#1F5A2C,#4CAF50)] text-white">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/75">Portfolio overview</p>
              <h2 className="text-3xl font-semibold md:text-4xl">Move faster without losing sight of what matters.</h2>
              <p className="text-sm text-white/80 md:text-base">TaskFlow gives every project a calmer operating rhythm with clear deadlines, visible assignees, and accountable delivery.</p>
            </div>
            <div className="grid grid-cols-2 gap-4 rounded-[1.75rem] bg-white/10 p-4 backdrop-blur">
              <div>
                <p className="text-sm text-white/70">Projects</p>
                <p className="mt-2 text-3xl font-semibold">{data?.length ?? 0}</p>
              </div>
              <div>
                <p className="text-sm text-white/70">Delivery focus</p>
                <p className="mt-2 text-3xl font-semibold">Green</p>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-2xl bg-emerald-100 p-3 text-[var(--color-primary)]">
              <Plus size={18} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[var(--color-text)]">Create project</h3>
              <p className="text-sm text-[var(--color-muted)]">Start a new initiative with a clear working brief.</p>
            </div>
          </div>
          <form className="space-y-4" onSubmit={onSubmit}>
            <Input label="Project name" name="name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} error={fieldErrors.name} />
            <label className="flex flex-col gap-2 text-sm font-medium text-[var(--color-text)]">
              <span>Description</span>
              <textarea className="min-h-28 rounded-2xl border border-emerald-100 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} />
              {fieldErrors.description ? <span className="text-xs font-medium text-rose-600">{fieldErrors.description}</span> : null}
            </label>
            {formError ? <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{formError}</p> : null}
            <Button type="submit" fullWidth loading={createState.isLoading}>Create project</Button>
          </form>
        </Card>
      </section>

      <section className="space-y-4">
        {!isLoading && !isError && data ? (
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="bg-white/85">
              <p className="text-sm text-[var(--color-muted)]">Active projects</p>
              <p className="mt-2 text-3xl font-semibold text-[var(--color-text)]">{data.filter((project) => project.status === 'active').length}</p>
            </Card>
            <Card className="bg-white/85">
              <p className="text-sm text-[var(--color-muted)]">Open tasks</p>
              <p className="mt-2 text-3xl font-semibold text-[var(--color-text)]">{data.reduce((sum, project) => sum + (project.taskCount - project.completedTaskCount), 0)}</p>
            </Card>
            <Card className="bg-white/85">
              <p className="text-sm text-[var(--color-muted)]">Completion rate</p>
              <p className="mt-2 text-3xl font-semibold text-[var(--color-text)]">
                {data.reduce((sum, project) => sum + project.taskCount, 0) === 0
                  ? '0%'
                  : `${Math.round((data.reduce((sum, project) => sum + project.completedTaskCount, 0) / data.reduce((sum, project) => sum + project.taskCount, 0)) * 100)}%`}
              </p>
            </Card>
          </div>
        ) : null}

        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-[var(--color-text)]">Projects</h2>
            <p className="text-sm text-[var(--color-muted)]">Track every active workstream from kickoff to done.</p>
          </div>
        </div>

        {isLoading ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <Card key={index} className="space-y-4">
                <Skeleton className="h-5 w-28" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-5 w-24" />
              </Card>
            ))}
          </div>
        ) : null}

        {isError ? <ErrorState message={toApiError(error).error} actionLabel="Try again" onAction={refetch} /> : null}

        {!isLoading && !isError && data?.length === 0 ? (
          <EmptyState title="No projects yet" message="Create your first project to start routing tasks, assignees, and delivery dates." actionLabel="Create project" onAction={() => document.querySelector<HTMLInputElement>('input[name="name"]')?.focus()} />
        ) : null}

        {!isLoading && !isError && data && data.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {data.map((project) => (
              <Card key={project.id} className="group flex h-full flex-col justify-between gap-5 bg-white/95">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="rounded-2xl bg-emerald-50 p-3 text-[var(--color-primary)]">
                      <Folders size={18} />
                    </div>
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-[var(--color-primary)]">{project.status}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[var(--color-text)]">{project.name}</h3>
                    <p className="mt-2 line-clamp-3 text-sm text-[var(--color-muted)]">{project.description}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3 rounded-2xl bg-[var(--color-bg)] p-4 text-sm">
                    <div>
                      <p className="text-[var(--color-muted)]">Tasks</p>
                      <p className="mt-1 font-semibold text-[var(--color-text)]">{project.taskCount}</p>
                    </div>
                    <div>
                      <p className="text-[var(--color-muted)]">Completed</p>
                      <p className="mt-1 font-semibold text-[var(--color-text)]">{project.completedTaskCount}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs text-[var(--color-muted)]">
                    <span>Updated {formatDate(project.updatedAt)}</span>
                    <Link className="inline-flex items-center gap-2 font-semibold text-[var(--color-primary)]" to={`/projects/${project.id}`}>
                      Open board <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : null}
      </section>
    </div>
  )
}
