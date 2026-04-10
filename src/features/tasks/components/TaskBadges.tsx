import { Badge } from '../../../components/ui/Badge'
import type { TaskPriority, TaskStatus } from '../../../lib/types'

export function StatusBadge({ status }: { status: TaskStatus }) {
  const config: Record<TaskStatus, { label: string; tone: 'neutral' | 'warning' | 'success' }> = {
    todo: { label: 'To do', tone: 'neutral' },
    in_progress: { label: 'In progress', tone: 'warning' },
    done: { label: 'Done', tone: 'success' },
  }

  return <Badge tone={config[status].tone}>{config[status].label}</Badge>
}

export function PriorityBadge({ priority }: { priority: TaskPriority }) {
  const config: Record<TaskPriority, { label: string; tone: 'neutral' | 'warning' | 'danger' }> = {
    low: { label: 'Low', tone: 'neutral' },
    medium: { label: 'Medium', tone: 'warning' },
    high: { label: 'High', tone: 'danger' },
  }

  return <Badge tone={config[priority].tone}>{config[priority].label}</Badge>
}
