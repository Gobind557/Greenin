import { LoaderCircle } from 'lucide-react'

export function Spinner({ label = 'Loading...' }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-3 rounded-3xl border border-emerald-100 bg-white/80 px-4 py-6 text-sm text-[var(--color-muted)]">
      <LoaderCircle className="animate-spin text-[var(--color-primary)]" size={18} />
      <span>{label}</span>
    </div>
  )
}
