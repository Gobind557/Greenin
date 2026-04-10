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
      <span>{label}</span>
      <input
        id={inputId}
        className={cn(
          'rounded-2xl border border-emerald-100 bg-white px-4 py-3 text-sm text-[var(--color-text)] shadow-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100',
          error && 'border-rose-300 focus:border-rose-400 focus:ring-rose-100',
          className,
        )}
        {...props}
      />
      {error ? <span className="text-xs font-medium text-rose-600">{error}</span> : null}
    </label>
  )
}
