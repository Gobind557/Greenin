import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { useAppDispatch } from '../../../app/hooks'
import { setSession } from '../../../app/uiSlice'
import { Button } from '../../../components/ui/Button'
import { Card } from '../../../components/ui/Card'
import { Input } from '../../../components/ui/Input'
import { toApiError } from '../../../lib/api'
import type { AuthFormValues } from '../../../lib/types'
import { useRegisterMutation } from '../authApi'

function validate(values: Required<AuthFormValues>) {
  const fields: Record<string, string> = {}
  if (!values.name.trim()) fields.name = 'Name is required'
  if (!values.email.trim()) fields.email = 'Email is required'
  if (!values.password.trim()) fields.password = 'Password is required'
  if (values.password.length < 8) fields.password = 'Password must be at least 8 characters'
  return fields
}

export function RegisterPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const [register, state] = useRegisterMutation()
  const [form, setForm] = useState<Required<AuthFormValues>>({ name: '', email: '', password: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState('')

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    setFormError('')
    if (Object.keys(nextErrors).length > 0) return

    try {
      const session = await register(form).unwrap()
      dispatch(setSession(session))
      navigate('/projects', { replace: true })
    } catch (error) {
      const apiError = toApiError(error)
      setErrors(apiError.fields ?? {})
      setFormError(apiError.error)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--page-background)] p-4">
      <Card className="w-full max-w-md p-8">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--color-primary)]">Greening India Tech</p>
          <h1 className="mt-3 text-3xl font-semibold text-[var(--color-text)]">Create your workspace</h1>
          <p className="mt-2 text-sm text-[var(--color-muted)]">Start organizing projects, assignees, and delivery dates in one clean flow.</p>
        </div>
        <form className="space-y-4" onSubmit={onSubmit}>
          <Input label="Full name" name="name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} error={errors.name} />
          <Input label="Email" name="email" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} error={errors.email} />
          <Input label="Password" name="password" type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} error={errors.password} />
          {formError ? <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{formError}</p> : null}
          <Button type="submit" fullWidth loading={state.isLoading}>Create account</Button>
        </form>
        <p className="mt-6 text-center text-sm text-[var(--color-muted)]">
          Already have an account? <Link className="font-semibold text-[var(--color-primary)]" to="/login">Sign in</Link>
        </p>
      </Card>
    </div>
  )
}
