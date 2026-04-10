import type { PropsWithChildren } from 'react'
import { X } from 'lucide-react'

import { cn } from '../../lib/utils'

interface ModalProps extends PropsWithChildren {
  open: boolean
  title: string
  onClose: () => void
  className?: string
}

export function Modal({ open, title, onClose, className, children }: ModalProps) {
  if (!open) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm">
      <div className={cn('relative w-full max-w-2xl rounded-[2rem] bg-white p-6 shadow-2xl', className)}>
        <button
          type="button"
          className="absolute right-5 top-5 rounded-full bg-slate-100 p-2 text-slate-500 transition hover:bg-slate-200"
          onClick={onClose}
          aria-label="Close modal"
        >
          <X size={18} />
        </button>
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-[var(--color-text)]">{title}</h2>
          <p className="mt-1 text-sm text-[var(--color-muted)]">Keep teams aligned with clear ownership and realistic delivery dates.</p>
        </div>
        {children}
      </div>
    </div>
  )
}
