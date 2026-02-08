'use client'

import { useState, useEffect } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/contexts/auth-context'
import type { Booking } from '@/lib/types'
import { api } from '@/lib/api'
import { toast } from 'sonner'
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Check,
  X,
  Clock,
  Loader2,
  CreditCard,
  Wallet,
  Banknote,
  Eye,
  Image as ImageIcon,
  Download,
  Calendar,
  Sparkles,
  User,
  History as HistoryIcon,
  ShieldCheck,
  ChevronRight,
  IndianRupee
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface CatererBookingsProps {
  type: 'pending' | 'history'
}

export default function CatererBookings({ type }: CatererBookingsProps) {
  const { user } = useAuth()
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)

  const fetchBookings = async () => {
    try {
      const data = await api.bookings.getAll()

      const filteredBookings = data.filter((b: Booking) => {
        if (type === 'pending') return b.status === 'pending'
        return b.status === 'approved' || b.status === 'rejected' || b.status === 'completed'
      })

      filteredBookings.sort((a: Booking, b: Booking) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      setBookings(filteredBookings)
    } catch (error) {
      console.error('Failed to fetch caterer bookings:', error)
      toast.error('Failed to load operational data')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (user) {
      fetchBookings()
    }
  }, [user, type])

  const handleUpdateStatus = async (bookingId: string, newStatus: 'approved' | 'rejected') => {
    try {
      await api.bookings.updateStatus(bookingId, newStatus)
      toast.success(`Operational status updated: ${newStatus.toUpperCase()}`)
      fetchBookings()
    } catch (error: any) {
      toast.error(`Protocol failed: ${error.message}`)
    }
  }

  const handleVerifyPayment = async (bookingId: string) => {
    try {
      const currentBooking = bookings.find(b => b.id === bookingId)
      if (!currentBooking) return

      await api.bookings.updateStatus(bookingId, currentBooking.status, {
        paymentStatus: 'verified'
      })
      toast.success('Financial clearance confirmed')
      fetchBookings()
    } catch (error: any) {
      toast.error(`Verification failed: ${error.message}`)
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4 animate-in fade-in duration-500">
        <div className="relative">
          <Loader2 className="h-10 w-10 animate-spin text-emerald-500" />
          <div className="absolute inset-0 blur-xl bg-emerald-500/20 rounded-full animate-pulse" />
        </div>
        <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Querying Database</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="animate-in fade-in slide-in-from-top-4 duration-500">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-6 h-1 bg-white/10 rounded-full" />
          <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em]">
            {type === 'pending' ? 'Active Inbound Stream' : 'Archive Registry'}
          </p>
        </div>
      </div>

      {bookings.length === 0 ? (
        <div className="glass-card p-20 rounded-[40px] border-white/5 bg-white/[0.01] text-center animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 border border-white/5 opacity-20">
            <HistoryIcon className="w-8 h-8 text-white" />
          </div>
          <p className="text-white/30 text-[10px] font-black uppercase tracking-widest italic">
            {type === 'pending' ? 'No pending deployment requests detected.' : 'Historical database is empty.'}
          </p>
        </div>
      ) : (
        <div className="grid gap-6">
          {bookings.map((booking, index) => (
            <div
              key={booking.id}
              className="glass-card rounded-[40px] border-white/10 overflow-hidden group animate-in fade-in slide-in-from-bottom-8 duration-700"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="p-8 md:p-10 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white/[0.02] group-hover:bg-white/[0.04] transition-colors relative overflow-hidden">
                <div className="absolute -left-10 -top-10 w-40 h-40 bg-emerald-500/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="flex items-center gap-6 relative z-10">
                  <div className="w-16 h-16 bg-white/5 rounded-[24px] flex items-center justify-center border border-white/5 shadow-2xl group-hover:scale-105 transition-transform duration-500">
                    <Sparkles className="w-7 h-7 text-emerald-500" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-[9px] font-black text-white/20 uppercase tracking-[0.2em]">Deployment Identity</p>
                    <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter group-hover:text-emerald-500 transition-colors">
                      {booking.serviceName || (booking as any).service?.name || 'Storefront Order'}
                    </h3>
                    <div className="flex items-center gap-4 pt-1">
                      <div className="flex items-center gap-2">
                        <User className="w-3 h-3 text-white/30" />
                        <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">
                          {(booking as any).user?.fullName || booking.userName}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col md:items-end gap-3 relative z-10">
                  <div className="flex items-center gap-3">
                    {booking.status === 'pending' ? (
                      <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse shadow-[0_0_8px_rgba(245,158,11,0.8)]" />
                        <span className="text-[9px] font-black text-amber-500 uppercase tracking-widest">Awaiting Approval</span>
                      </div>
                    ) : booking.status === 'approved' ? (
                      <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                        <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">Standard Cleared</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20">
                        <span className="text-[9px] font-black text-red-500 uppercase tracking-widest">{booking.status}</span>
                      </div>
                    )}
                  </div>

                  <div className={cn(
                    "flex items-center gap-2 px-4 py-1.5 rounded-full border transition-all duration-500",
                    booking.paymentStatus === 'received' || booking.paymentStatus === 'verified'
                      ? "bg-blue-500/10 border-blue-500/20 text-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.1)]"
                      : "bg-white/5 border-white/5 text-white/20"
                  )}>
                    {booking.paymentMethod === 'upi' && <Wallet className="w-3 h-3" />}
                    {booking.paymentMethod === 'bank' && <CreditCard className="w-3 h-3" />}
                    {booking.paymentMethod === 'cod' && <Banknote className="w-3 h-3" />}
                    <span className="text-[9px] font-black uppercase tracking-widest leading-none">
                      {booking.paymentMethod || 'Manual'} | {booking.paymentStatus || 'Pending'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-8 md:p-10 bg-white/[0.01]">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  <div className="space-y-2">
                    <p className="text-[9px] font-black text-white/20 uppercase tracking-widest flex items-center gap-2">
                      <Calendar className="w-3 h-3" /> Event Date
                    </p>
                    <p className="font-bold text-lg text-white tracking-widest">{new Date(booking.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase()}</p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-[9px] font-black text-white/20 uppercase tracking-widest flex items-center gap-2">
                      <IndianRupee className="w-3 h-3" /> Settlement
                    </p>
                    <p className="font-black text-lg text-emerald-500 tracking-tighter italic uppercase leading-none">₹{booking.amount?.toLocaleString()}</p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-[9px] font-black text-white/20 uppercase tracking-widest">Scale (Plates)</p>
                    <p className="font-bold text-lg text-white tracking-widest">{booking.plates || 1}</p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-[9px] font-black text-white/20 uppercase tracking-widest flex items-center gap-2">
                      <Clock className="w-3 h-3" /> Launch Window
                    </p>
                    <p className="font-bold text-lg text-white tracking-widest">{booking.orderTime || '00:00'}</p>
                  </div>
                </div>

                <div className="mt-10 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-end items-center gap-4">
                  {booking.status === 'pending' && type === 'pending' && (
                    <div className="flex gap-4 w-full md:w-auto">
                      <Button
                        variant="ghost"
                        className="flex-1 md:flex-none h-14 px-10 bg-white/5 hover:bg-red-900/20 hover:text-red-500 text-white/40 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-white/5"
                        onClick={() => handleUpdateStatus(booking.id, 'rejected')}
                      >
                        <X className="w-4 h-4 mr-3" /> Terminate
                      </Button>
                      <Button
                        className="flex-1 md:flex-none h-14 px-10 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-emerald-600/20"
                        onClick={() => handleUpdateStatus(booking.id, 'approved')}
                      >
                        <Check className="w-4 h-4 mr-3" /> Approve Deployment
                      </Button>
                    </div>
                  )}

                  {booking.status === 'approved' && booking.paymentStatus === 'received' && (
                    <div className="flex flex-col md:flex-row items-center gap-6 w-full md:w-auto">
                      <div className="flex items-center gap-3 px-6 py-2 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500">
                        <Check className="w-4 h-4" />
                        <span className="text-[10px] font-black uppercase tracking-widest italic leading-none">Payment Signal Incoming</span>
                      </div>

                      {(booking as any).paymentScreenshot && (
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button className="h-14 px-10 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-600/20 group">
                              <Eye className="w-4 h-4 mr-3 group-hover:scale-110 transition-transform" /> Review Verification Proof
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl bg-[#050505] border-white/10 p-0 overflow-hidden rounded-[40px] shadow-2xl">
                            <div className="p-8 border-b border-white/5 bg-white/[0.02]">
                              <div className="flex items-center gap-3">
                                <ShieldCheck className="w-5 h-5 text-blue-500" />
                                <h2 className="text-xl font-black text-white italic uppercase tracking-tight">Security Clearance Protocol</h2>
                              </div>
                            </div>
                            <div className="p-8 flex items-center justify-center bg-black/40">
                              <div className="relative group">
                                <img
                                  src={(booking as any).paymentScreenshot}
                                  alt="Payment Proof"
                                  className="max-h-[50vh] object-contain rounded-2xl shadow-2xl border border-white/10 group-hover:scale-[1.02] transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                              </div>
                            </div>
                            <div className="p-8 bg-white/[0.02] border-t border-white/5 flex flex-col md:flex-row justify-end gap-4">
                              <Button variant="ghost" className="h-14 px-8 bg-white/5 hover:bg-white/10 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest border border-white/5" asChild>
                                <a href={(booking as any).paymentScreenshot} download={`Payment_Proof_${booking.id}.png`}>
                                  <Download className="w-4 h-4 mr-3" /> Download Artifact
                                </a>
                              </Button>
                              <Button className="h-14 px-10 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-emerald-600/20" onClick={() => handleVerifyPayment(booking.id)}>
                                Authenticate Settlement
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      )}
                    </div>
                  )}

                  {booking.status === 'approved' && booking.paymentStatus === 'verified' && (
                    <div className="flex items-center gap-4 px-8 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                      <ShieldCheck className="w-5 h-5" />
                      <span className="text-[10px] font-black uppercase tracking-[0.3em] italic">Full Financial Clearance</span>
                    </div>
                  )}

                  {booking.status === 'approved' && !['received', 'verified'].includes(booking.paymentStatus || '') && (
                    <Button
                      className="h-14 px-10 bg-white/5 hover:bg-blue-600 hover:text-white transition-all text-white/40 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-white/5 group"
                      onClick={() => handleVerifyPayment(booking.id)}
                    >
                      Initialize Manual Clearance <ChevronRight className="w-4 h-4 ml-3 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
