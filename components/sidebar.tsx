'use client'

import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { useAuth } from '@/contexts/auth-context'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface SidebarItem {
  href: string
  label: string
  icon?: string
}

interface SidebarProps {
  items: SidebarItem[]
  baseHref: string
}

export function Sidebar({ items, baseHref }: SidebarProps) {
  const { logout } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  return (
    <div className="w-64 bg-sidebar text-sidebar-foreground border-r border-sidebar-border min-h-screen flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-sidebar-border">
        <Link href={baseHref} className="flex items-center gap-2">
          <div className="w-10 h-10 rounded bg-sidebar-primary text-sidebar-primary-foreground flex items-center justify-center font-bold">
            S
          </div>
          <div className="font-bold text-lg">ServiceX</div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'block px-4 py-3 rounded text-sm font-medium transition-colors',
              pathname === item.href
                ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                : 'hover:bg-sidebar-accent text-sidebar-foreground'
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border space-y-2">
        <Button
          variant="outline"
          className="w-full bg-transparent"
          onClick={handleLogout}
        >
          Logout
        </Button>
      </div>
    </div>
  )
}
