import { LogOut, Menu, Search } from 'lucide-react'

import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { logout } from '../../app/uiSlice'
import { Button } from '../ui/Button'

export function Navbar() {
  const dispatch = useAppDispatch()
  const user = useAppSelector((state) => state.ui.user)

  return (
    <header className="sticky top-0 z-20 mb-6 flex items-center justify-between gap-4 rounded-[2rem] border border-white/70 bg-white/80 px-4 py-4 shadow-[0_20px_60px_-36px_rgba(34,84,61,0.35)] backdrop-blur md:px-6">
      <div className="flex items-center gap-3">
        <button className="rounded-2xl border border-emerald-100 bg-emerald-50 p-3 text-[var(--color-primary)] lg:hidden" type="button" aria-label="Open navigation">
          <Menu size={18} />
        </button>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-primary)]">TaskFlow Workspace</p>
          <h1 className="text-xl font-semibold text-[var(--color-text)] md:text-2xl">Build with clarity, ship with calm.</h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-2 rounded-2xl border border-emerald-100 bg-[var(--color-bg)] px-4 py-3 text-sm text-[var(--color-muted)] md:flex">
          <Search size={16} />
          <span>Search projects, tasks, assignees</span>
        </div>
        <div className="hidden rounded-2xl bg-emerald-50 px-4 py-3 text-right md:block">
          <p className="text-sm font-semibold text-[var(--color-text)]">{user?.name ?? 'Guest'}</p>
          <p className="text-xs text-[var(--color-muted)]">{user?.email ?? 'No session'}</p>
        </div>
        <Button variant="ghost" className="px-3" onClick={() => dispatch(logout())}>
          <LogOut size={16} />
          <span className="hidden sm:inline">Logout</span>
        </Button>
      </div>
    </header>
  )
}
