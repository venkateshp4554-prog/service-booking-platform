'use client'

import { useAuth } from '@/contexts/auth-context'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Header } from '@/components/header'
import { CATERER_MENU_ITEMS } from '@/lib/caterer-menu'
import { api } from '@/lib/api'
import type { Booking, Service } from '@/lib/types'
import {
  Loader2,
  Star,
  Plus,
  TrendingUp,
  Users,
  ShoppingBag,
  IndianRupee,
  LayoutDashboard,
  Bell,
  Activity,
  ChevronRight
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

export default function CatererDashboard() {
  const { user } = useAuth()
  const router = useRouter()
  const [bookings, setBookings] = useState<Booking[]>([])
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user && user.role !== 'caterer') {
      router.push('/login')
    }
  }, [user, router])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [bookingsData, servicesData] = await Promise.all([
          api.bookings.getAll(),
          api.services.getAll()
        ])
        setBookings(bookingsData)
        setServices(servicesData.filter((s: Service) => s.catererId === user?.id))
      } catch (error) {
        console.error('Failed to fetch caterer dashboard stats:', error)
      } finally {
        setLoading(false)
      }
    }

    if (user && user.role === 'caterer') {
      fetchData()
    }
  }, [user])

  if (!user || user.role !== 'caterer') {
    return null
  }

  const activeServices = services.length
  const pendingBookings = bookings.filter(b => b.status === 'pending').length
  const approvedBookings = bookings.filter(b => b.status === 'approved' || b.status === 'completed').length
  const totalRevenue = bookings
    .filter(b => b.status === 'completed' || b.status === 'approved')
    .reduce((sum, b) => sum + (b.amount || 0), 0)

  return (
    <div className="flex flex-col min-h-screen relative overflow-x-hidden">
      <Header items={CATERER_MENU_ITEMS} baseHref="/caterer/dashboard" />

      {/* Background Image with Overlay */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-black/85 backdrop-blur-[1px]" />
      </div>

      <main className="relative z-10 flex-1 pt-24 pb-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="mb-12 animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-1 bg-emerald-500 rounded-full" />
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-400">Merchant Terminal</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter italic uppercase leading-none">
                  Operations <span className="text-emerald-500">Center</span>
                </h1>
                <p className="text-white/40 text-sm max-w-xl font-medium leading-relaxed">
                  Welcome back, <span className="text-white font-bold">{user?.fullName}</span>. Your culinary network is operating at optimal parameters.
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="glass-card px-6 py-3 rounded-2xl border-white/5 flex items-center gap-4 bg-white/[0.02]">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
                  <div className="space-y-0.5">
                    <p className="text-[8px] font-black uppercase tracking-widest text-white/30">System Status</p>
                    <p className="text-[10px] font-black uppercase tracking-widest text-emerald-400 underline decoration-emerald-500/20 underline-offset-4">Synchronized</p>
                  </div>
                </div>
                <button className="w-12 h-12 glass-card rounded-2xl border-white/5 flex items-center justify-center hover:bg-white/10 transition-colors group">
                  <Bell className="w-5 h-5 text-white/40 group-hover:text-white transition-colors" />
                </button>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-40 gap-6">
              <div className="relative">
                <div className="w-20 h-20 rounded-3xl border-2 border-emerald-500/20 animate-spin" />
                <Loader2 className="absolute inset-0 m-auto h-8 w-8 animate-spin text-emerald-500" />
                <div className="absolute inset-0 blur-2xl bg-emerald-500/20 rounded-full animate-pulse" />
              </div>
              <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] animate-pulse">Initializing Data Stream</p>
            </div>
          ) : (
            <div className="grid lg:grid-cols-4 gap-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
              <div className="lg:col-span-3 space-y-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  <div className="glass-card p-6 rounded-[32px] border-white/10 group hover:border-blue-500/40 hover:bg-white/[0.04] transition-all duration-500 cursor-default">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 group-hover:scale-110 transition-transform">
                        <ShoppingBag className="w-5 h-5 text-blue-500" />
                      </div>
                      <TrendingUp className="w-4 h-4 text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <p className="text-[9px] font-black uppercase tracking-widest text-white/20 group-hover:text-blue-400 transition-colors mb-1">Active Services</p>
                    <h3 className="text-4xl font-black text-white tracking-tighter italic">{activeServices}</h3>
                  </div>

                  <div className="glass-card p-6 rounded-[32px] border-white/10 group hover:border-amber-500/40 hover:bg-white/[0.04] transition-all duration-500 cursor-default">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center border border-amber-500/20 group-hover:scale-110 transition-transform">
                        <Activity className="w-5 h-5 text-amber-500" />
                      </div>
                      <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                    </div>
                    <p className="text-[9px] font-black uppercase tracking-widest text-white/20 group-hover:text-amber-400 transition-colors mb-1">Pending Orders</p>
                    <h3 className="text-4xl font-black text-white tracking-tighter italic">{pendingBookings}</h3>
                  </div>

                  <div className="glass-card p-6 rounded-[32px] border-white/10 group hover:border-emerald-500/40 hover:bg-white/[0.04] transition-all duration-500 cursor-default">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 group-hover:scale-110 transition-transform">
                        <Users className="w-5 h-5 text-emerald-500" />
                      </div>
                    </div>
                    <p className="text-[9px] font-black uppercase tracking-widest text-white/20 group-hover:text-emerald-400 transition-colors mb-1">Confirmed</p>
                    <h3 className="text-4xl font-black text-white tracking-tighter italic">{approvedBookings}</h3>
                  </div>

                  <div className="glass-card p-6 rounded-[32px] border-white/10 group hover:border-purple-500/40 hover:bg-white/[0.04] transition-all duration-500 cursor-default">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20 group-hover:scale-110 transition-transform">
                        <IndianRupee className="w-5 h-5 text-purple-500" />
                      </div>
                    </div>
                    <p className="text-[9px] font-black uppercase tracking-widest text-white/20 group-hover:text-purple-400 transition-colors mb-1">Total Yield</p>
                    <h3 className="text-3xl font-black text-white tracking-tighter italic">₹{totalRevenue.toLocaleString()}</h3>
                  </div>
                </div>

                {/* Main Analytics Grid */}
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="glass-card p-10 rounded-[40px] border-white/10 relative overflow-hidden group">
                    <div className="absolute -left-20 -top-20 w-80 h-80 bg-emerald-500/10 rounded-full blur-[100px] group-hover:bg-emerald-500/20 transition-all duration-1000" />

                    <div className="relative z-10 space-y-8">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10">
                            <Star className="text-amber-500 w-6 h-6 fill-amber-500/20" />
                          </div>
                          <div>
                            <h2 className="text-xl font-black text-white italic uppercase tracking-tight">Market Strength</h2>
                            <p className="text-white/30 text-[9px] font-black uppercase tracking-[0.2em]">Efficiency & Volume Parameters</p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-6 pt-4">
                        <div className="space-y-3">
                          <div className="flex justify-between items-end">
                            <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Network Reach</p>
                            <p className="text-[11px] font-black text-emerald-400 uppercase tracking-widest">Top 15%</p>
                          </div>
                          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full w-[85%] bg-emerald-500 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)] group-hover:w-[90%] transition-all duration-1000" />
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div className="flex justify-between items-end">
                            <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Service Reliability</p>
                            <p className="text-[11px] font-black text-blue-400 uppercase tracking-widest">99.8%</p>
                          </div>
                          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full w-[99.8%] bg-blue-500 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="glass-card p-10 rounded-[40px] border-white/10 relative overflow-hidden flex flex-col justify-between group">
                    <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-purple-500/10 rounded-full blur-[100px] group-hover:bg-purple-500/20 transition-all duration-1000" />

                    <div className="relative z-10 space-y-6">
                      <div className="flex items-center justify-between">
                        <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10">
                          <LayoutDashboard className="text-purple-500 w-6 h-6" />
                        </div>
                        <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">Operational Pulse</p>
                      </div>

                      <h3 className="text-3xl font-black text-white italic uppercase tracking-tighter leading-tight">
                        Scale your <span className="text-purple-500">Infrastructure</span>
                      </h3>
                      <p className="text-[11px] text-white/40 font-bold leading-relaxed tracking-wide">
                        Deploy new service modules or calibrate existing inventory to capture evolving market demand.
                      </p>
                    </div>

                    <Button
                      onClick={() => router.push('/caterer/items/add')}
                      className="relative z-10 w-full h-14 bg-white/5 hover:bg-white/10 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] border border-white/10 transition-all mt-8 group"
                    >
                      <Plus className="w-4 h-4 mr-3 group-hover:rotate-90 transition-transform duration-500" /> Initialize New Asset
                    </Button>
                  </div>
                </div>
              </div>

              {/* Sidebar Info */}
              <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-1000 delay-300">
                <div className="glass-card p-10 rounded-[40px] border-emerald-500/20 relative overflow-hidden">
                  <div className="absolute inset-0 bg-emerald-500/[0.02] pointer-events-none" />
                  <h4 className="text-[11px] font-black text-white uppercase tracking-[0.3em] mb-8 flex items-center gap-3">
                    <div className="w-1.5 h-6 bg-emerald-500 rounded-full" /> Operational Logic
                  </h4>
                  <div className="space-y-4">
                    <Button
                      onClick={() => router.push('/caterer/bookings/manage')}
                      className="w-full h-14 bg-white/5 hover:bg-emerald-600 hover:text-white transition-all text-white/60 rounded-2xl justify-between px-6 text-[10px] font-black uppercase tracking-widest border border-white/5 group"
                    >
                      Process Deployments <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                    <Button
                      onClick={() => router.push('/caterer/payments')}
                      className="w-full h-14 bg-white/5 hover:bg-white/10 text-white/60 rounded-2xl justify-between px-6 text-[10px] font-black uppercase tracking-widest border border-white/5 group"
                    >
                      Yield Ledger <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>

                <div className="glass-card p-8 rounded-[40px] border-white/5 bg-white/[0.01]">
                  <h4 className="text-[10px] font-black text-white/20 uppercase tracking-widest mb-4">Merchant Protocol</h4>
                  <p className="text-[10px] text-white/30 font-bold leading-relaxed tracking-wide">
                    Ensure all operational parameters are documented. Real-time logging increases client trust and deployment confirmed-ratio.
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
