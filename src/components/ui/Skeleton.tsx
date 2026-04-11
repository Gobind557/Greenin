export function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse rounded-2xl border border-[var(--color-border)] bg-[var(--color-primary-soft)]/20 ${className}`} />
}
