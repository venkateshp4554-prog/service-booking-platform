'use client'

import { useAuth } from '@/contexts/auth-context'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Header } from '@/components/header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { USER_MENU_ITEMS } from '@/lib/user-menu'
import { api } from '@/lib/api'
import type { Booking } from '@/lib/types'
import { Loader2, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function UserDashboard() {
  const { user } = useAuth()
  const router = useRouter()
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user && user.role !== 'user') {
      router.push('/login')
    }
  }, [user, router])

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await api.bookings.getAll()
        setBookings(data)
      } catch (error) {
        console.error('Failed to fetch dashboard stats:', error)
      } finally {
        setLoading(false)
      }
    }

    if (user && user.role === 'user') {
      fetchStats()
    }
  }, [user])

  if (!user || user.role !== 'user') {
    return null
  }

  const totalBookings = bookings.length
  const pendingBookings = bookings.filter(b => b.status === 'pending').length
  const amountSpent = bookings
    .filter(b => b.status === 'completed' || b.status === 'approved')
    .reduce((sum, b) => sum + (b.amount || 0), 0)

  return (
    <div className="flex flex-col min-h-screen relative overflow-x-hidden">
      <Header items={USER_MENU_ITEMS} baseHref="/user/dashboard" />

      {/* Background Image with Overlay */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px]" />
      </div>

      <main className="relative z-10 flex-1 pt-24 pb-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10 animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-1 bg-blue-600 rounded-full" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-400">User Command Center</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter italic uppercase leading-tight">
                  Welcome, <span className="text-blue-500">{user?.fullName.split(' ')[0]}</span>
                </h1>
                <p className="text-white/70 text-base mt-4 max-w-2xl font-medium leading-relaxed">
                  Your event, our expertise. Manage your high-end catering bookings and explore global flavors.
                </p>
              </div>
              <div className="glass-card px-6 py-3 rounded-2xl border-white/10 shadow-xl">
                <p className="text-[11px] font-black uppercase tracking-widest text-white/60 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  System Status: <span className="text-emerald-400 font-black">Operational</span>
                </p>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="relative">
                <Loader2 className="h-12 w-12 animate-spin text-blue-500" />
                <div className="absolute inset-0 blur-xl bg-blue-500/20 rounded-full animate-pulse" />
              </div>
            </div>
          ) : (
            <div className="grid lg:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">
              <div className="lg:col-span-3 space-y-6">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="glass-card p-8 rounded-[40px] group hover:border-blue-500/30 transition-all duration-500 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform">
                      <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center font-black text-2xl text-black shadow-lg">B</div>
                    </div>
                    <p className="text-[11px] font-black uppercase tracking-widest text-white/70 mb-2">Total Orders</p>
                    <h3 className="text-5xl font-black text-white tabular-nums tracking-tighter">{totalBookings}</h3>
                    <div className="mt-6 flex items-center gap-2">
                      <div className="h-1 w-12 bg-blue-600 rounded-full" />
                      <span className="text-[10px] text-white/50 font-bold uppercase tracking-wider">Historical Total</span>
                    </div>
                  </div>

                  <div className="glass-card p-8 rounded-[40px] group hover:border-amber-500/30 transition-all duration-500 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform">
                      <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center font-black text-2xl text-black shadow-lg">P</div>
                    </div>
                    <p className="text-[11px] font-black uppercase tracking-widest text-white/70 mb-2">In Process</p>
                    <h3 className="text-5xl font-black text-white tabular-nums tracking-tighter">{pendingBookings}</h3>
                    <div className="mt-6 flex items-center gap-2">
                      <div className="h-1 w-12 bg-amber-500 rounded-full" />
                      <span className="text-[10px] text-white/50 font-bold uppercase tracking-wider">Awaiting Confirm</span>
                    </div>
                  </div>

                  <div className="glass-card p-8 rounded-[40px] group hover:border-emerald-500/30 transition-all duration-500 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform">
                      <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center font-black text-2xl text-black shadow-lg">₹</div>
                    </div>
                    <p className="text-[11px] font-black uppercase tracking-widest text-white/70 mb-2">Total Invested</p>
                    <h3 className="text-5xl font-black text-white tabular-nums tracking-tighter">₹{amountSpent.toLocaleString()}</h3>
                    <div className="mt-6 flex items-center gap-2">
                      <div className="h-1 w-12 bg-emerald-500 rounded-full" />
                      <span className="text-[10px] text-white/50 font-bold uppercase tracking-wider">Volume Secured</span>
                    </div>
                  </div>
                </div>

                {/* Main Content Area */}
                <div className="glass-card p-8 rounded-[40px] border-white/10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 bg-blue-600/20 rounded-[20px] flex items-center justify-center border border-blue-500/20">
                      <Star className="text-blue-500 w-7 h-7" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-black text-white italic uppercase tracking-tight">Active Expeditions</h2>
                      <p className="text-white/40 text-[11px] font-bold uppercase tracking-widest mt-1">Next event horizons start here</p>
                    </div>
                  </div>

                  <div className="p-16 border border-white/5 rounded-[32px] bg-white/[0.02] text-center shadow-inner">
                    <p className="text-white/70 text-base font-medium italic leading-relaxed max-w-lg mx-auto">
                      "CaterX represents the pinnacle of service management.
                      Navigate using the control bar to explore culinary masters."
                    </p>
                  </div>
                </div>
              </div>

              {/* Sidebar Info */}
              <div className="space-y-6">
                <div className="glass-card p-8 rounded-[40px] border-blue-500/20 shadow-2xl">
                  <h4 className="text-[12px] font-black text-white uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Quick Shortcuts
                  </h4>
                  <div className="space-y-3">
                    <Button
                      onClick={() => router.push('/user/services')}
                      className="w-full h-14 bg-white/5 hover:bg-white/10 text-white rounded-2xl justify-start px-6 text-[11px] font-black uppercase tracking-widest border border-white/10 transition-all hover:translate-x-1"
                    >
                      Explore Services
                    </Button>
                    <Button
                      onClick={() => router.push('/user/profile')}
                      className="w-full h-14 bg-white/5 hover:bg-white/10 text-white rounded-2xl justify-start px-6 text-[11px] font-black uppercase tracking-widest border border-white/10 transition-all hover:translate-x-1"
                    >
                      Account Settings
                    </Button>
                  </div>
                </div>

                <div className="glass-card p-6 rounded-[32px]">
                  <h4 className="text-[11px] font-black text-white uppercase tracking-widest mb-2">Platform Note</h4>
                  <p className="text-[10px] text-white/30 font-bold leading-relaxed">
                    All activities are encrypted and monitored for performance. CaterX ensures 99.9% uptime for all booking flows.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
