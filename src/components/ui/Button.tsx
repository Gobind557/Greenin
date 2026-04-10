import type { ButtonHTMLAttributes, PropsWithChildren } from 'react'

import { cn } from '../../lib/utils'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  loading?: boolean
  fullWidth?: boolean
}

const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: 'bg-[var(--color-primary)] text-white shadow-lg shadow-emerald-950/10 hover:bg-[var(--color-primary-strong)]',
  secondary: 'bg-[var(--color-accent)] text-[var(--color-text)] hover:bg-emerald-200',
  ghost: 'bg-white/60 text-[var(--color-text)] ring-1 ring-emerald-100 hover:bg-white',
  danger: 'bg-rose-600 text-white hover:bg-rose-700',
}

export function Button({
  className,
  children,
  variant = 'primary',
  loading,
  fullWidth,
  disabled,
  ...props
}: PropsWithChildren<ButtonProps>) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-emerald-300 disabled:cursor-not-allowed disabled:opacity-60',
        variants[variant],
        fullWidth && 'w-full',
        className,
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? 'Please wait...' : children}
    </button>
  )
}
