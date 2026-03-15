'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { ChevronRight } from 'lucide-react'
import { useState } from 'react'
import type { NavItem } from '@/lib/constants/nav-items'

interface NavItemProps {
  item: NavItem
  depth?: number
}

export function NavItem({ item, depth = 0 }: NavItemProps) {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
  const hasChildren = item.children && item.children.length > 0

  return (
    <div className="space-y-1">
      <Link
        href={item.href}
        className={cn(
          'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all hover:bg-accent',
          isActive ? 'bg-accent text-accent-foreground' : 'text-muted-foreground',
          depth > 0 && 'ml-6'
        )}
        onClick={(e) => {
          if (hasChildren) {
            e.preventDefault()
            setIsOpen(!isOpen)
          }
        }}
      >
        <item.icon className="h-4 w-4" />
        <span className="flex-1">{item.title}</span>
        {item.label && (
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
            {item.label}
          </span>
        )}
        {hasChildren && (
          <ChevronRight
            className={cn('h-4 w-4 transition-transform', isOpen && 'rotate-90')}
          />
        )}
      </Link>
      {hasChildren && isOpen && (
        <div className="space-y-1">
          {item.children?.map((child) => (
            <NavItem key={child.href} item={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  )
}
