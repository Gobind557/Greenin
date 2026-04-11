import type { ButtonHTMLAttributes, PropsWithChildren } from 'react'

import { cn } from '../../lib/utils'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'danger'
  loading?: boolean
  fullWidth?: boolean
}

const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: 'border border-[var(--color-primary)] bg-[var(--color-primary)] text-white shadow-[0_12px_30px_-18px_rgba(46,125,50,0.55)] hover:border-[var(--color-primary-mid)] hover:bg-[var(--color-primary-mid)]',
  secondary: 'border border-[var(--color-primary-soft)] bg-[var(--color-primary-soft)]/20 text-[var(--color-primary)] hover:bg-[var(--color-primary-soft)]/30',
  tertiary: 'border border-[var(--color-border)] bg-white text-[var(--color-text)] hover:border-[var(--color-primary-soft)] hover:bg-[var(--color-bg)]',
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
        'inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-semibold transition duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-soft)] disabled:cursor-not-allowed disabled:opacity-60',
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
