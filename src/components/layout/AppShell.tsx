import { useState, type PropsWithChildren } from "react";

import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";

export function AppShell({ children }: PropsWithChildren) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--page-background)] px-4 py-4 md:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-[1280px] flex-col gap-5 xl:gap-6 lg:flex-row">
        <Sidebar isOpen={sidebarOpen} onDismiss={() => setSidebarOpen(false)} />
        <main className="flex-1 space-y-5">
          <Navbar onOpenSidebar={() => setSidebarOpen(true)} />
          {children}
        </main>
      </div>
      {sidebarOpen ? (
        <div
          className="fixed inset-0 z-20 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      ) : null}
    </div>
  );
}
