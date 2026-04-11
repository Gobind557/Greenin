import type { PropsWithChildren } from 'react'

import { Navbar } from './Navbar'
import { Sidebar } from './Sidebar'

export function AppShell({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen bg-[var(--page-background)] px-4 py-4 md:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-[1280px] gap-5 xl:gap-6">
        <Sidebar />
        <main className="flex-1 space-y-5">
          <Navbar />
          {children}
        </main>
      </div>
    </div>
  )
}
