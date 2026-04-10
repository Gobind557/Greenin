import { useMemo, useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

import { useAppDispatch } from '../../../app/hooks'
import { setSession } from '../../../app/uiSlice'
import { Button } from '../../../components/ui/Button'
import { Input } from '../../../components/ui/Input'
import { toApiError } from '../../../lib/api'
import type { AuthFormValues } from '../../../lib/types'
import { AuthLayout } from '../components/AuthLayout'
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
    <AuthLayout
      eyebrow="TaskFlow"
      title="Welcome back"
      description="Bring calm to every sprint with a greener, clearer workflow."
    >
      <form className="space-y-4" onSubmit={onSubmit}>
        <Input label="Email" name="email" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} error={errors.email} />
        <Input label="Password" name="password" type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} error={errors.password} />
        {formError ? <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{formError}</p> : null}
        <Button type="submit" fullWidth loading={state.isLoading}>Login</Button>
      </form>
      <div className="mt-5 rounded-2xl bg-[var(--color-bg)] p-4 text-sm text-[var(--color-muted)]">
        <p className="font-semibold text-[var(--color-text)]">Demo credentials</p>
        <p className="mt-2">Email: <span className="font-medium text-[var(--color-primary)]">demo@taskflow.com</span></p>
        <p>Password: <span className="font-medium text-[var(--color-primary)]">password123</span></p>
      </div>
      <p className="mt-6 text-center text-sm text-[var(--color-muted)]">
        New here? <Link className="font-semibold text-[var(--color-primary)]" to="/register">Create an account</Link>
      </p>
    </AuthLayout>
  )
}
