import { CheckCircle2, ClipboardList, LayoutDashboard } from 'lucide-react'
import { NavLink } from 'react-router-dom'

import { cn } from '../../lib/utils'

const links = [
  { to: '/projects', label: 'Projects', icon: LayoutDashboard },
  { to: '/projects', label: 'Task Board', icon: ClipboardList },
]

export function Sidebar() {
  return (
    <aside className="hidden w-72 shrink-0 rounded-[2rem] border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(235,248,239,0.95))] p-5 shadow-[0_24px_70px_-36px_rgba(37,99,65,0.55)] lg:flex lg:flex-col">
      <div className="mb-8 flex items-center gap-3 px-2">
        <div className="rounded-2xl bg-[var(--color-primary)] p-3 text-white shadow-lg shadow-emerald-900/20">
          <CheckCircle2 size={22} />
        </div>
        <div>
          <p className="text-lg font-semibold text-[var(--color-text)]">TaskFlow</p>
          <p className="text-sm text-[var(--color-muted)]">Greening India Tech</p>
        </div>
      </div>

      <nav className="space-y-2">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={label}
            to={to}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition',
                isActive
                  ? 'bg-[var(--color-primary)] text-white shadow-lg shadow-emerald-900/20'
                  : 'text-[var(--color-muted)] hover:bg-white hover:text-[var(--color-text)]',
              )
            }
          >
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto rounded-3xl bg-[linear-gradient(135deg,#2E7D32,#81C784)] p-5 text-white">
        <p className="text-sm font-semibold">Flow health</p>
        <p className="mt-2 text-3xl font-semibold">92%</p>
        <p className="mt-2 text-sm text-white/80">Healthy execution across teams, assignees, and delivery windows.</p>
      </div>
    </aside>
  )
}
