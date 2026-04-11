import { CheckCircle2, ClipboardList, LayoutDashboard, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

import { useAppSelector } from "../../app/hooks";
import { cn } from "../../lib/utils";

type SidebarProps = {
  isOpen: boolean;
  onDismiss: () => void;
};

export function Sidebar({ isOpen, onDismiss }: SidebarProps) {
  const location = useLocation();
  const currentProjectId = useAppSelector((state) => state.ui.currentProjectId);

  const links = [
    {
      to: "/projects",
      label: "Projects",
      icon: LayoutDashboard,
      isActive: location.pathname === "/projects",
    },
    {
      to: currentProjectId ? `/projects/${currentProjectId}` : "/projects",
      label: "Task Board",
      icon: ClipboardList,
      isActive:
        location.pathname.startsWith("/projects/") &&
        location.pathname !== "/projects",
    },
  ];

  return (
    <aside
      className={cn(
        "rounded-[28px] border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-[0_22px_60px_-38px_rgba(37,99,65,0.42)] lg:flex lg:flex-col lg:w-72",
        isOpen ? "fixed inset-y-0 left-0 z-30 w-[min(85vw,280px)]" : "hidden",
      )}
    >
      <div className="mb-8 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-[var(--color-primary)] p-3 text-white shadow-lg shadow-emerald-900/20">
            <CheckCircle2 size={22} />
          </div>
          <div>
            <p className="text-lg font-semibold text-[var(--color-text)]">
              TaskFlow
            </p>
            <p className="text-sm text-[var(--color-muted)]">
              Greening India Tech
            </p>
          </div>
        </div>
        <button
          className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-2 text-[var(--color-primary)] lg:hidden"
          type="button"
          aria-label="Close navigation"
          onClick={onDismiss}
        >
          <X size={18} />
        </button>
      </div>

      <nav className="space-y-2">
        {links.map(({ to, label, icon: Icon, isActive }) => (
          <Link
            key={label}
            to={to}
            onClick={onDismiss}
            className={cn(
              "flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-medium transition",
              isActive
                ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white shadow-lg shadow-emerald-900/20"
                : "border-transparent bg-[var(--color-card)] text-[var(--color-muted)] hover:border-[var(--color-border)] hover:bg-[rgba(255,255,255,0.12)] dark:hover:bg-[rgba(255,255,255,0.08)] hover:text-[var(--color-text)]",
            )}
          >
            <Icon size={18} />
            <span>{label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
