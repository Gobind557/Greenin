import { CheckCircle2, ClipboardList, LayoutDashboard } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

import { useAppSelector } from '../../app/hooks'
import { cn } from '../../lib/utils'

export function Sidebar() {
  const location = useLocation()
  const currentProjectId = useAppSelector((state) => state.ui.currentProjectId)

  const links = [
    {
      to: '/projects',
      label: 'Projects',
      icon: LayoutDashboard,
      isActive: location.pathname === '/projects',
    },
    {
      to: currentProjectId ? `/projects/${currentProjectId}` : '/projects',
      label: 'Task Board',
      icon: ClipboardList,
      isActive: location.pathname.startsWith('/projects/') && location.pathname !== '/projects',
    },
  ]

  return (
    <aside className="hidden w-72 shrink-0 rounded-[28px] border border-[var(--color-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(246,251,247,0.98))] p-6 shadow-[0_22px_60px_-38px_rgba(37,99,65,0.42)] lg:flex lg:flex-col">
      <div className="mb-8 flex items-center gap-3">
        <div className="rounded-2xl bg-[var(--color-primary)] p-3 text-white shadow-lg shadow-emerald-900/20">
          <CheckCircle2 size={22} />
        </div>
        <div>
          <p className="text-lg font-semibold text-[var(--color-text)]">TaskFlow</p>
          <p className="text-sm text-[var(--color-muted)]">Greening India Tech</p>
        </div>
      </div>

      <nav className="space-y-2">
        {links.map(({ to, label, icon: Icon, isActive }) => (
          <Link
            key={label}
            to={to}
            className={cn(
              'flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-medium transition',
              isActive
                ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white shadow-lg shadow-emerald-900/20'
                : 'border-transparent bg-transparent text-[var(--color-muted)] hover:border-[var(--color-border)] hover:bg-white hover:text-[var(--color-text)]',
            )}
          >
            <Icon size={18} />
            <span>{label}</span>
          </Link>
        ))}
      </nav>

    </aside>
  )
}
