'use client'

import { useState, useEffect } from 'react'
import { api } from '@/lib/api'
import {
  Loader2,
  ClipboardList,
  Search,
  Filter,
  Calendar,
  User,
  Store,
  IndianRupee,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Activity,
  ChevronRight,
  ExternalLink,
  ShieldCheck
} from 'lucide-react'
import { cn } from '@/lib/utils'

export default function AdminBookings() {
  const [bookings, setBookings] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const fetchBookings = async () => {
      setLoading(true)
      try {
        const data = await api.bookings.getAll()
        setBookings(data)
      } catch (error) {
        console.error('Failed to fetch bookings', error)
      } finally {
        setTimeout(() => setLoading(false), 800)
      }
    }
    fetchBookings()
  }, [])

  const filteredBookings = bookings.filter(b =>
    b.service?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.user?.fullName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.caterer?.fullName?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-6">
        <div className="relative">
          <Loader2 className="h-12 w-12 animate-spin text-blue-500/20" />
          <Activity className="absolute inset-0 m-auto h-5 w-5 text-blue-500 animate-pulse" />
          <div className="absolute inset-0 blur-2xl bg-blue-500/10 rounded-full animate-pulse" />
        </div>
        <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Synchronizing Traffic Stream</p>
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">

      {/* Monitor Controls */}
      <div className="glass-card p-6 rounded-[30px] border-white/10 bg-white/[0.02] flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="relative flex-1 max-w-md w-full group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-blue-500 transition-colors" />
          <input
            type="text"
            placeholder="FILTER TRAFFIC STREAM..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-14 w-full pl-14 pr-8 bg-white/5 border border-white/10 text-white rounded-2xl focus:border-blue-500/50 transition-all font-bold tracking-widest uppercase text-[10px]"
          />
        </div>
        <div className="flex items-center gap-6 px-4">
          <div className="text-right">
            <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.4em] mb-1">Total Signals</p>
            <p className="text-sm font-black text-white italic tracking-widest">{bookings.length}</p>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="text-right flex items-center gap-3">
            <div>
              <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.4em] mb-1">Link Status</p>
              <p className="text-sm font-black text-emerald-500 italic tracking-widest">ACTIVE</p>
            </div>
            <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] animate-pulse" />
          </div>
        </div>
      </div>

      {/* Booking Matrix */}
      <div className="grid gap-6">
        {filteredBookings.length === 0 ? (
          <div className="glass-card p-20 rounded-[50px] border-white/5 bg-white/[0.01] text-center">
            <ClipboardList className="w-12 h-12 text-white/10 mx-auto mb-6" />
            <p className="text-[10px] font-black text-white/20 uppercase tracking-widest italic">No matching signals detected in surveillance sector.</p>
          </div>
        ) : (
          filteredBookings.map((booking, i) => (
            <div
              key={booking.id}
              className="glass-card group p-8 rounded-[40px] border-white/5 bg-white/[0.01] hover:bg-white/[0.03] hover:border-white/10 transition-all duration-500 relative overflow-hidden"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              {/* Background Glyph */}
              <div className="absolute -right-10 -bottom-10 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity duration-700">
                <Activity className="w-64 h-64 text-white" />
              </div>

              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative z-10">
                <div className="flex items-center gap-8 flex-1">
                  <div className="w-20 h-20 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center text-white/20 group-hover:text-blue-500 group-hover:border-blue-500/30 transition-all duration-500 relative">
                    <Calendar className="w-8 h-8" />
                    <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-4">
                      <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter group-hover:text-blue-400 transition-colors">
                        {booking.service?.name || 'UNKNOWN_INTENT'}
                      </h3>
                      <div className={cn(
                        "px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-[0.2em] border shadow-lg",
                        booking.status === 'approved' ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                          booking.status === 'rejected' ? "bg-red-500/10 text-red-400 border-red-500/20" :
                            booking.status === 'completed' ? "bg-blue-500/10 text-blue-400 border-blue-500/20" :
                              "bg-amber-500/10 text-amber-400 border-amber-500/20"
                      )}>
                        {booking.status.toUpperCase()} PROTOCOL
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-8">
                      <div className="flex items-center gap-2 text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] italic">
                        <User className="w-3.5 h-3.5 text-blue-500/40" /> <span className="text-white/20 mr-1">Origin:</span> {booking.user?.fullName}
                      </div>
                      <div className="flex items-center gap-2 text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] italic">
                        <Store className="w-3.5 h-3.5 text-purple-500/40" /> <span className="text-white/20 mr-1">Merchant:</span> {booking.caterer?.fullName}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-12 w-full lg:w-auto justify-between lg:justify-end border-t lg:border-t-0 pt-6 lg:pt-0 border-white/5">
                  <div className="text-right">
                    <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.4em] mb-2">Signal Timestamp</p>
                    <div className="flex items-center gap-3 justify-end">
                      <Clock className="w-3.5 h-3.5 text-white/10" />
                      <span className="text-sm font-black text-white tracking-widest italic">{new Date(booking.date || booking.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.4em] mb-2">Resource Value</p>
                    <p className="text-2xl font-black text-emerald-400 tracking-tighter italic leading-none">₹{booking.amount}</p>
                  </div>

                  <div className="hidden sm:flex w-12 h-12 rounded-2xl bg-white/5 border border-white/10 items-center justify-center text-white/20 group-hover:text-blue-500 group-hover:bg-blue-500/10 transition-all cursor-pointer">
                    <ExternalLink className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
