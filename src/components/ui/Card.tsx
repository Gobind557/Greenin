import type { HTMLAttributes, PropsWithChildren } from 'react'

import { cn } from '../../lib/utils'

export function Card({ className, children, ...props }: PropsWithChildren<HTMLAttributes<HTMLDivElement>>) {
  return (
    <div
      className={cn(
        'rounded-3xl border border-white/70 bg-[var(--color-card)] p-6 shadow-[0_20px_60px_-30px_rgba(34,84,61,0.25)] backdrop-blur',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
