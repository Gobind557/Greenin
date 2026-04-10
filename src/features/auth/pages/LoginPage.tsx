import { useMemo, useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

import { useAppDispatch } from '../../../app/hooks'
import { setSession } from '../../../app/uiSlice'
import { Button } from '../../../components/ui/Button'
import { Card } from '../../../components/ui/Card'
import { Input } from '../../../components/ui/Input'
import { toApiError } from '../../../lib/api'
import type { AuthFormValues } from '../../../lib/types'
import { useLoginMutation } from '../authApi'

function validate(values: AuthFormValues) {
  const fields: Record<string, string> = {}
  if (!values.email.trim()) fields.email = 'Email is required'
  if (!values.password.trim()) fields.password = 'Password is required'
  return fields
}

export function LoginPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const [login, state] = useLoginMutation()
  const [form, setForm] = useState<AuthFormValues>({ email: 'demo@taskflow.com', password: 'password123' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState('')

  const redirectTo = useMemo(() => (location.state as { from?: string } | null)?.from ?? '/projects', [location.state])

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    setFormError('')
    if (Object.keys(nextErrors).length > 0) return

    try {
      const session = await login(form).unwrap()
      dispatch(setSession(session))
      navigate(redirectTo, { replace: true })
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
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--color-primary)]">TaskFlow</p>
          <h1 className="mt-3 text-3xl font-semibold text-[var(--color-text)]">Welcome back</h1>
          <p className="mt-2 text-sm text-[var(--color-muted)]">Bring calm to every sprint with a greener, clearer workflow.</p>
        </div>
        <form className="space-y-4" onSubmit={onSubmit}>
          <Input label="Email" name="email" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} error={errors.email} />
          <Input label="Password" name="password" type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} error={errors.password} />
          {formError ? <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{formError}</p> : null}
          <Button type="submit" fullWidth loading={state.isLoading}>Login</Button>
        </form>
        <p className="mt-6 text-center text-sm text-[var(--color-muted)]">
          New here? <Link className="font-semibold text-[var(--color-primary)]" to="/register">Create an account</Link>
        </p>
      </Card>
    </div>
  )
}
