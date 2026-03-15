'use client'

import { useEffect, useState } from 'react'
import { useSession, signOut } from 'next-auth/react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { useSidebar } from '@/hooks/use-sidebar'
import { useMediaQuery } from '@/hooks/use-media-query'
import { navItems } from '@/lib/constants/nav-items'
import { NavItem } from './nav-item'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Brain, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface SidebarProps {
  className?: string
}

export function Sidebar({ className }: SidebarProps) {
  const { data: session } = useSession()
  const pathname = usePathname()
  const { isOpen, close } = useSidebar()
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!isDesktop) {
      close()
    }
  }, [pathname, isDesktop, close])

  if (!mounted) return null

  const filteredNavItems = navItems.filter(
    (item) => !item.roles || (session?.user?.role && item.roles.includes(session.user.role as any))
  )

  return (
    <>
      {!isDesktop && isOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm"
          onClick={close}
        />
      )}

      <aside
        className={cn(
          'fixed left-0 top-0 z-50 flex h-full w-64 flex-col border-r bg-gradient-to-b from-background to-muted/30 backdrop-blur-sm transition-transform duration-300 ease-in-out md:static md:translate-x-0',
          !isOpen && '-translate-x-full',
          className
        )}
      >
        {/* Logo with gradient */}
        <div className="flex h-16 items-center border-b border-primary/10 px-6">
          <Link href="/" className="flex items-center gap-2 font-semibold group">
            <div className="relative">
              <Brain className="h-6 w-6 text-primary transition-transform group-hover:scale-110" />
              <Sparkles className="absolute -right-1 -top-1 h-3 w-3 text-yellow-500 animate-pulse" />
            </div>
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent font-bold">
              AI Learning
            </span>
          </Link>
        </div>

        {/* Navigation */}
        <ScrollArea className="flex-1 py-4">
          <nav className="space-y-1 px-3">
            {filteredNavItems.map((item) => (
              <NavItem key={item.href} item={item} />
            ))}
          </nav>
        </ScrollArea>

        {/* Footer with gradient button */}
        <div className="border-t border-primary/10 p-4">
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all"
            onClick={() => signOut()}
          >
            <span>Log out</span>
          </Button>
        </div>
      </aside>
    </>
  )
}
