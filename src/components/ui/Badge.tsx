import type { HTMLAttributes } from 'react'

import { cn } from '../../lib/utils'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: 'neutral' | 'success' | 'warning' | 'danger'
}

const tones = {
  neutral: 'border border-slate-200 bg-slate-100 text-slate-700',
  success: 'border border-[var(--color-border)] bg-[var(--color-primary-soft)]/25 text-[var(--color-primary)]',
  warning: 'bg-amber-100 text-amber-700',
  danger: 'bg-rose-100 text-rose-700',
}

export function Badge({ className, tone = 'neutral', ...props }: BadgeProps) {
  return (
    <span
      className={cn('inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold', tones[tone], className)}
      {...props}
    />
  )
}
