'use client'

import { useSession } from 'next-auth/react'
import { redirect } from 'next/navigation'
import { Sidebar } from './sidebar'
import { Topbar } from './topbar'
import { useSidebar } from '@/hooks/use-sidebar'
import { cn } from '@/lib/utils'

interface DashboardLayoutProps {
  children: React.ReactNode
  requiredRole?: 'STUDENT' | 'INSTRUCTOR' | 'ADMIN'
}

export function DashboardLayout({ children, requiredRole }: DashboardLayoutProps) {
  const { data: session, status } = useSession()
  const { isOpen } = useSidebar()

  if (status === 'loading') {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  if (!session) {
    redirect('/login')
  }

  if (requiredRole && session.user?.role !== requiredRole) {
    redirect('/dashboard')
  }

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Topbar />
        <main
          className={cn(
            'flex-1 overflow-y-auto bg-muted/50 p-6 transition-all duration-300',
            !isOpen && 'md:ml-0'
          )}
        >
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  )
}
