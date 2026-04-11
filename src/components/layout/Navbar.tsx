import { LogOut, Menu, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { logout } from "../../app/uiSlice";
import { Button } from "../ui/Button";
import {
  getPreferredTheme,
  getStoredTheme,
  persistTheme,
  setDocumentTheme,
  type ThemeMode,
} from "../../lib/theme";

type NavbarProps = {
  onOpenSidebar: () => void;
};

export function Navbar({ onOpenSidebar }: NavbarProps) {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.ui.user);
  const [theme, setTheme] = useState<ThemeMode>(
    getStoredTheme() ?? getPreferredTheme(),
  );

  useEffect(() => {
    setDocumentTheme(theme);
    persistTheme(theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme((current) => (current === "dark" ? "light" : "dark"));

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between gap-4 rounded-[28px] border border-[var(--color-border)] bg-[var(--color-card)]/88 px-5 py-5 shadow-[0_18px_45px_-36px_rgba(34,84,61,0.3)] backdrop-blur md:px-7">
      <div className="flex items-center gap-3">
        <button
          className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] p-3 text-[var(--color-primary)] lg:hidden"
          type="button"
          aria-label="Open navigation"
          onClick={onOpenSidebar}
        >
          <Menu size={18} />
        </button>
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-primary)]">
            TaskFlow Workspace
          </p>
          <h1 className="text-2xl text-[var(--color-text)] md:text-[2rem]">
            Build with clarity, ship with calm.
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button
          variant="tertiary"
          className="px-3"
          onClick={toggleTheme}
          aria-pressed={theme === "dark"}
          aria-label={
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
        >
          {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          <span className="hidden sm:inline">
            {theme === "dark" ? "Light" : "Dark"}
          </span>
        </Button>

        <div className="hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] px-4 py-3 text-right md:block">
          <p className="text-sm font-semibold text-[var(--color-text)]">
            {user?.name ?? "Guest"}
          </p>
          <p className="text-xs text-[var(--color-muted)]">
            {user?.email ?? "No session"}
          </p>
        </div>
        <Button
          variant="tertiary"
          className="px-3"
          onClick={() => dispatch(logout())}
        >
          <LogOut size={16} />
          <span className="hidden sm:inline">Logout</span>
        </Button>
      </div>
    </header>
  );
}
