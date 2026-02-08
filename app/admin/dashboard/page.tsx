'use client'

import { useAuth } from '@/contexts/auth-context'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Header } from '@/components/header'
import { api } from '@/lib/api'
import {
  Loader2,
  Users,
  Store,
  ChefHat,
  ClipboardList,
  IndianRupee,
  TrendingUp,
  Activity,
  ArrowUpRight,
  Clock,
  ShieldCheck,
  Globe,
  Zap,
  LayoutDashboard,
  Bell
} from 'lucide-react'
import { cn } from '@/lib/utils'

const ADMIN_MENU_ITEMS = [
  {
    label: 'Management',
    items: [
      { label: 'Users', href: '/admin/users' },
      { label: 'Caterers', href: '/admin/caterers' },
      { label: 'Services', href: '/admin/services' },
    ],
  },
  {
    label: 'Platform',
    items: [
      { label: 'Bookings', href: '/admin/bookings' },
      { label: 'Payments', href: '/admin/payments' },
      { label: 'Reviews', href: '/admin/reviews' },
      { label: 'Settings', href: '/admin/settings' },
    ],
  },
]

export default function AdminDashboard() {
  const { user } = useAuth()
  const router = useRouter()
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user && user.role !== 'admin') {
      router.push('/login')
      return;
    }

    if (user && user.role === 'admin') {
      const fetchStats = async () => {
        try {
          const data = await api.admin.getStats()
          setStats(data)
        } catch (error) {
          console.error('Failed to fetch admin stats', error)
        } finally {
          setLoading(false)
        }
      }
      fetchStats()
    }
  }, [user, router])

  if (!user || user.role !== 'admin') {
    return null
  }

  return (
    <div className="flex flex-col min-h-screen relative overflow-x-hidden">
      <Header items={ADMIN_MENU_ITEMS} baseHref="/admin/dashboard" />

      {/* Background with Data Grid Overlay */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-black/92 backdrop-blur-[2px]" />
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:40px_40px]" />
      </div>

      <main className="relative z-10 flex-1 pt-24 pb-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto space-y-12">

          {/* Executive Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-1 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-400">Governance Terminal</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter italic uppercase leading-none">
                Admin <span className="text-blue-500">Nexus</span>
              </h1>
              <p className="text-white/40 text-sm max-w-xl font-medium leading-relaxed">
                Welcome back, Agent <span className="text-white">{user.fullName || user.username}</span>. Platform integrity and operational telemetry are nominal.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="glass-card px-6 py-4 rounded-2xl flex items-center gap-4 border-white/5 bg-white/[0.02]">
                <Clock className="w-5 h-5 text-blue-500" />
                <div>
                  <p className="text-[8px] font-black text-white/20 uppercase tracking-widest leading-none mb-1">Last Update</p>
                  <p className="text-xs font-bold text-white tracking-widest">{new Date().toLocaleTimeString()}</p>
                </div>
              </div>
              <button className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500 hover:bg-blue-500 hover:text-white transition-all group">
                <Bell className="w-6 h-6 group-hover:scale-110 transition-transform" />
              </button>
            </div>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-32 gap-6">
              <div className="relative">
                <Loader2 className="h-12 w-12 animate-spin text-blue-500/20" />
                <LayoutDashboard className="absolute inset-0 m-auto h-5 w-5 text-blue-500 animate-pulse" />
                <div className="absolute inset-0 blur-2xl bg-blue-500/10 rounded-full animate-pulse" />
              </div>
              <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Synchronizing Platform Data</p>
            </div>
          ) : (
            <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: 'Platform Users', value: stats?.counts?.users || 0, icon: Users, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
                  { label: 'Service Partners', value: stats?.counts?.caterers || 0, icon: ChefHat, color: 'text-blue-500', bg: 'bg-blue-500/10' },
                  { label: 'Active Catalog', value: stats?.counts?.services || 0, icon: Store, color: 'text-purple-500', bg: 'bg-purple-500/10' },
                  { label: 'Total Logs', value: stats?.counts?.bookings || 0, icon: ClipboardList, color: 'text-amber-500', bg: 'bg-amber-500/10' },
                ].map((stat, i) => (
                  <div key={i} className="glass-card p-8 rounded-[40px] border-white/10 bg-white/[0.02] relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                      <stat.icon className={cn("w-20 h-20", stat.color)} />
                    </div>
                    <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] mb-4">{stat.label}</p>
                    <div className="flex items-end gap-2">
                      <span className="text-4xl font-black text-white italic tracking-tighter">{stat.value}</span>
                      <TrendingUp className={cn("w-4 h-4 mb-2", stat.color)} />
                    </div>
                    <div className="mt-6 w-full h-1 bg-white/5 rounded-full overflow-hidden">
                      <div className={cn("h-full w-[70%]", stat.bg.replace('/10', ''))} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Revenue & Activity */}
              <div className="grid lg:grid-cols-3 gap-8">

                {/* Revenue Module */}
                <div className="glass-card p-10 rounded-[50px] border-white/10 bg-white/[0.02] relative overflow-hidden group">
                  <div className="absolute -top-20 -right-20 w-64 h-64 bg-emerald-500/10 blur-[100px] rounded-full" />
                  <div className="space-y-8 relative z-10">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500">
                        <IndianRupee className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Aggregated Revenue</p>
                        <h3 className="text-xl font-black text-white italic uppercase tracking-tight">Financial Matrix</h3>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-6xl font-black text-emerald-400 tracking-tighter italic leading-none">
                        ₹{stats?.counts?.revenue?.toLocaleString() || 0}
                      </p>
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] italic">Nominal Growth</span>
                        <div className="flex items-center gap-1 text-emerald-500 text-[10px] font-black">
                          <ArrowUpRight className="w-3 h-3" /> +12.4%
                        </div>
                      </div>
                    </div>

                    <div className="pt-8 border-t border-white/5 grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mb-1">Integrity Score</p>
                        <p className="text-sm font-bold text-white tracking-widest italic uppercase">99.8%</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mb-1">Verification</p>
                        <p className="text-sm font-bold text-blue-400 tracking-widest italic uppercase">Sync Active</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Activity Ledger */}
                <div className="lg:col-span-2 glass-card rounded-[50px] border-white/10 bg-white/[0.01] overflow-hidden flex flex-col shadow-2xl">
                  <div className="p-10 border-b border-white/5 bg-white/[0.02] flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500">
                        <Activity className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Operational Stream</p>
                        <h3 className="text-xl font-black text-white italic uppercase tracking-tight">Activity Ledger</h3>
                      </div>
                    </div>
                    <ShieldCheck className="w-6 h-6 text-white/10" />
                  </div>

                  <div className="flex-1 p-10 overflow-y-auto max-h-[400px] scrollbar-hide">
                    {stats?.recentActivity?.length > 0 ? (
                      <div className="space-y-6">
                        {stats.recentActivity.map((booking: any, i: number) => (
                          <div
                            key={booking.id}
                            className="group flex items-center justify-between p-6 rounded-[30px] bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-white/10 transition-all duration-500"
                            style={{ animationDelay: `${i * 100}ms` }}
                          >
                            <div className="flex items-center gap-6">
                              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-white/20 group-hover:text-blue-500 transition-colors">
                                <Globe className="w-5 h-5" />
                              </div>
                              <div className="space-y-1">
                                <p className="text-sm font-black text-white italic uppercase tracking-tight leading-none">
                                  {booking.user?.fullName} <span className="text-white/20 text-[10px] font-bold not-italic px-2">TO</span> {booking.service?.name}
                                </p>
                                <div className="flex items-center gap-3">
                                  <span className="text-[9px] font-black text-white/20 uppercase tracking-widest">{new Date(booking.createdAt).toLocaleDateString()}</span>
                                  <div className="w-1 h-1 bg-white/10 rounded-full" />
                                  <span className="text-[9px] font-black text-blue-400 uppercase tracking-widest">{booking.id.split('-')[0].toUpperCase()}</span>
                                </div>
                              </div>
                            </div>
                            <div className="text-right flex flex-col items-end gap-2">
                              <p className="text-lg font-black text-white tracking-tighter italic leading-none">₹{booking.amount}</p>
                              <div className={cn(
                                "px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest",
                                booking.status === 'completed' ? "bg-emerald-500/10 text-emerald-500" :
                                  booking.status === 'pending' ? "bg-amber-500/10 text-amber-500" : "bg-blue-500/10 text-blue-500"
                              )}>
                                {booking.status}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="h-full flex flex-col items-center justify-center py-10 opacity-20">
                        <Zap className="w-12 h-12 mb-4" />
                        <p className="text-[10px] font-black uppercase tracking-widest italic">Stream IDLE. No active signals detected.</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
