import { FolderOpen } from 'lucide-react'

import { Button } from './Button'
import { Card } from './Card'

interface EmptyStateProps {
  title: string
  message: string
  actionLabel?: string
  onAction?: () => void
}

export function EmptyState({ title, message, actionLabel, onAction }: EmptyStateProps) {
  return (
    <Card className="border-dashed border-emerald-200 bg-white/90 text-center">
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-6">
        <div className="rounded-full bg-emerald-100 p-4 text-[var(--color-primary)]">
          <FolderOpen size={28} />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-semibold text-[var(--color-text)]">{title}</h3>
          <p className="text-sm text-[var(--color-muted)]">{message}</p>
        </div>
        {actionLabel && onAction ? <Button onClick={onAction}>{actionLabel}</Button> : null}
      </div>
    </Card>
  )
}
