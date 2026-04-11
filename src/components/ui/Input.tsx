import type { InputHTMLAttributes } from 'react'

import { cn } from '../../lib/utils'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
}

export function Input({ label, error, className, id, ...props }: InputProps) {
  const inputId = id ?? props.name ?? label

  return (
    <label className="flex flex-col gap-2 text-sm font-medium text-[var(--color-text)]" htmlFor={inputId}>
      <span className="text-sm font-semibold">{label}</span>
      <input
        id={inputId}
        className={cn(
          'min-h-12 rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3 text-sm text-[var(--color-text)] shadow-sm outline-none transition placeholder:text-slate-400 hover:border-[var(--color-primary-soft)] focus:border-[var(--color-primary-mid)] focus:ring-2 focus:ring-[var(--color-primary-soft)]/35',
          error && 'border-rose-300 focus:border-rose-400 focus:ring-rose-100',
          className,
        )}
        {...props}
      />
      {error ? <span className="text-xs font-medium text-rose-600">{error}</span> : null}
    </label>
  )
}
