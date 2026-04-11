import type { HTMLAttributes, PropsWithChildren } from 'react'

import { cn } from '../../lib/utils'

export function Card({ className, children, ...props }: PropsWithChildren<HTMLAttributes<HTMLDivElement>>) {
  return (
    <div
      className={cn(
        'rounded-[28px] border border-[var(--color-border)] bg-[var(--color-card)] p-6 md:p-7 shadow-[0_20px_50px_-34px_rgba(34,84,61,0.22)] transition duration-200',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
