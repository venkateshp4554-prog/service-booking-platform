'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { useAuth } from '@/contexts/auth-context'
import { NotificationBell } from './notification-bell'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Sun, Moon, Star, User, EyeOff, Mail, Phone, Lock, Eye, Loader2, ArrowRight } from 'lucide-react'

interface HeaderItem {
  label: string
  href: string
}

interface HeaderGroup {
  label: string
  items: HeaderItem[]
}

interface HeaderProps {
  items: (HeaderItem | HeaderGroup)[]
  baseHref: string
}

function isHeaderGroup(item: HeaderItem | HeaderGroup): item is HeaderGroup {
  return 'items' in item && Array.isArray(item.items)
}

export function Header({ items, baseHref }: HeaderProps) {
  const { logout, user } = useAuth()
  const router = useRouter()
  const pathname = usePathname()
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [isDark, setIsDark] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const savedTheme = localStorage.getItem('servicex-theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const isDarkMode = savedTheme ? savedTheme === 'dark' : prefersDark
    setIsDark(isDarkMode)
    if (isDarkMode) document.documentElement.classList.add('dark')
  }, [])

  const toggleTheme = () => {
    const newTheme = !isDark
    setIsDark(newTheme)
    localStorage.setItem('servicex-theme', newTheme ? 'dark' : 'light')
    document.documentElement.classList.toggle('dark')
  }

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  const getInitials = (name: string) => {
    return name?.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2) || 'U'
  }

  return (
    <header className={cn(
      "fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl transition-all duration-300",
      isScrolled ? "top-2" : "top-4"
    )}>
      <div className="glass-card rounded-[24px] px-6 md:px-8 h-16 md:h-20 flex items-center justify-between border-white/10">
        {/* Logo & Brand */}
        <Link href={baseHref} className="flex items-center gap-3 group">
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/20 group-hover:scale-110 transition-transform">
            <Star className="text-white fill-current w-4 h-4 md:w-5 md:h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl md:text-2xl font-black tracking-tighter italic text-white uppercase leading-none">CaterX</span>
            <span className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-white/60 font-bold mt-1">Premium Flow</span>
          </div>
        </Link>

        {/* Navigation Menu - Desktop */}
        <nav className="hidden lg:flex items-center gap-1 ml-8">
          {items.map((item) => {
            if (isHeaderGroup(item)) {
              return (
                <div
                  key={item.label}
                  className="relative group"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button className="px-6 py-2.5 text-[12px] font-bold uppercase tracking-widest text-white/80 hover:text-white transition-all flex items-center gap-2">
                    {item.label}
                    <div className="w-1.5 h-1.5 rounded-full bg-white/40 group-hover:bg-blue-400" />
                  </button>

                  <div className="absolute left-0 mt-2 w-52 glass-card rounded-2xl border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 p-2 z-50">
                    {item.items.map((subitem) => (
                      <Link
                        key={subitem.href}
                        href={subitem.href}
                        className={cn(
                          "block px-5 py-3 text-[11px] font-bold uppercase tracking-widest rounded-xl transition-all mb-1 last:mb-0",
                          pathname === subitem.href
                            ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                            : "text-white/60 hover:text-white hover:bg-white/5"
                        )}
                      >
                        {subitem.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-6 py-2.5 text-[12px] font-bold uppercase tracking-widest transition-all rounded-xl",
                  pathname === item.href
                    ? "bg-white/10 text-white border border-white/10"
                    : "text-white/60 hover:text-white hover:bg-white/5"
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Right Section */}
        <div className="flex items-center gap-3 md:gap-5">
          <div className="hidden sm:block">
            <NotificationBell />
          </div>

          <button
            onClick={toggleTheme}
            className="p-3 rounded-xl bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10 transition-all"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <div className="relative group">
            <div className="flex items-center gap-4 cursor-pointer p-1.5 pr-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all">
              <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center font-black text-sm text-white shadow-lg">
                {getInitials(user?.fullName || 'U')}
              </div>
              <div className="hidden md:block text-left">
                <p className="text-[11px] font-black text-white leading-none uppercase tracking-tighter">{user?.fullName}</p>
                <p className="text-[9px] uppercase tracking-widest text-blue-400 font-bold mt-1">{user?.role}</p>
              </div>
            </div>

            <div className="absolute right-0 mt-3 w-60 glass-card rounded-3xl border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 p-3 z-50">
              <div className="flex items-center gap-3 p-3 border-b border-white/5 mb-2">
                <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center font-black text-sm text-white shadow-lg">
                  {getInitials(user?.fullName || 'U')}
                </div>
                <div>
                  <p className="text-xs font-bold text-white">{user?.fullName}</p>
                  <p className="text-[9px] text-white/40 truncate w-32">{user?.email}</p>
                </div>
              </div>

              <Link
                href={`/${user?.role}/profile`}
                className="flex items-center gap-3 px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-white/60 hover:text-white hover:bg-white/5 rounded-xl transition-all"
              >
                <User className="w-3.5 h-3.5" />
                Profile Settings
              </Link>

              <Button
                onClick={handleLogout}
                className="w-full mt-2 h-10 bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
              >
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
