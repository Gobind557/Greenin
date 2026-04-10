import type { PropsWithChildren } from 'react'

import { Card } from '../../../components/ui/Card'

interface AuthLayoutProps extends PropsWithChildren {
  eyebrow: string
  title: string
  description: string
}

export function AuthLayout({ eyebrow, title, description, children }: AuthLayoutProps) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[var(--page-background)] p-4">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(76,175,80,0.18),transparent_20%),radial-gradient(circle_at_bottom_left,rgba(46,125,50,0.12),transparent_26%)]" />
      <Card className="relative w-full max-w-md p-8">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--color-primary)]">{eyebrow}</p>
          <h1 className="mt-3 text-3xl font-semibold text-[var(--color-text)]">{title}</h1>
          <p className="mt-2 text-sm text-[var(--color-muted)]">{description}</p>
        </div>
        {children}
      </Card>
    </div>
  )
}
