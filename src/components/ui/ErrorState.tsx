import { AlertTriangle } from 'lucide-react'

import { Button } from './Button'
import { Card } from './Card'

interface ErrorStateProps {
  title?: string
  message: string
  actionLabel?: string
  onAction?: () => void
}

export function ErrorState({ title = 'Something went wrong', message, actionLabel, onAction }: ErrorStateProps) {
  return (
    <Card className="flex flex-col items-start gap-4 border-rose-100 bg-rose-50/70">
      <div className="flex items-center gap-3 text-rose-700">
        <AlertTriangle size={20} />
        <h3 className="text-lg font-semibold">{title}</h3>
      </div>
      <p className="text-sm text-rose-700/80">{message}</p>
      {actionLabel && onAction ? <Button variant="tertiary" className="border-rose-200 text-rose-700 hover:bg-rose-100" onClick={onAction}>{actionLabel}</Button> : null}
    </Card>
  )
}
