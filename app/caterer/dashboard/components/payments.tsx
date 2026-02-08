'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/auth-context'
import { Button } from '@/components/ui/button'
import type { Payment, Booking } from '@/lib/types'
import { api } from '@/lib/api'
import {
  Eye,
  TrendingUp,
  CheckCircle2,
  Clock,
  Loader2,
  ArrowUpRight,
  Download,
  ShieldCheck,
  CreditCard,
  IndianRupee,
  Activity,
  Calendar,
  Search
} from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog"
import { cn } from '@/lib/utils'

export default function CatererPayments() {
  const { user } = useAuth()
  const [payments, setPayments] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return
      try {
        const data = await api.payments.getAll()
        setPayments(data)
      } catch (error) {
        console.error('Failed to fetch caterer payments:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [user])

  const totalRevenue = payments.reduce((sum, p) => sum + (p.amount || 0), 0)
  const completedPayments = payments.filter((p) => p.status === 'completed' || p.status === 'verified').length
  const pendingPayments = payments.filter((p) => p.status === 'pending' || p.status === 'received').length

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-6">
        <div className="relative">
          <Loader2 className="h-12 w-12 animate-spin text-emerald-500/20" />
          <Activity className="absolute inset-0 m-auto h-5 w-5 text-emerald-500 animate-pulse" />
          <div className="absolute inset-0 blur-2xl bg-emerald-500/10 rounded-full animate-pulse" />
        </div>
        <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Decrypting Ledger</p>
      </div>
    )
  }

  return (
    <div className="space-y-12">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in slide-in-from-top-8 duration-1000">
        <div className="glass-card p-8 rounded-[40px] border-white/10 bg-white/[0.02] relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
            <TrendingUp className="w-20 h-20 text-emerald-500" />
          </div>
          <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] mb-4">Gross Revenue</p>
          <div className="flex items-end gap-2">
            <span className="text-4xl font-black text-white italic tracking-tighter">₹{totalRevenue.toLocaleString()}</span>
            <div className="mb-2 flex items-center gap-1 text-[10px] font-black text-emerald-500 uppercase">
              <ArrowUpRight className="w-3 h-3" /> 12%
            </div>
          </div>
          <div className="mt-6 w-full h-1 bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 w-[70%] shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
          </div>
        </div>

        <div className="glass-card p-8 rounded-[40px] border-white/10 bg-white/[0.02] relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
            <CheckCircle2 className="w-20 h-20 text-blue-500" />
          </div>
          <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] mb-4">Settled Trans</p>
          <div className="flex items-end gap-2">
            <span className="text-4xl font-black text-white italic tracking-tighter">{completedPayments}</span>
            <span className="mb-2 text-[10px] font-black text-white/20 uppercase">Units</span>
          </div>
          <div className="mt-6 w-full h-1 bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 w-[85%] shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
          </div>
        </div>

        <div className="glass-card p-8 rounded-[40px] border-white/10 bg-white/[0.02] relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
            <Clock className="w-20 h-20 text-amber-500" />
          </div>
          <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] mb-4">Pending Clearance</p>
          <div className="flex items-end gap-2">
            <span className="text-4xl font-black text-white italic tracking-tighter">{pendingPayments}</span>
            <span className="mb-2 text-[10px] font-black text-white/20 uppercase">Units</span>
          </div>
          <div className="mt-6 w-full h-1 bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-amber-500 w-[30%] shadow-[0_0_8px_rgba(245,158,11,0.5)]" />
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
        <div className="glass-card rounded-[50px] border-white/10 overflow-hidden shadow-2xl">
          <div className="p-10 border-b border-white/5 bg-white/[0.02] flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-6 h-1 bg-emerald-500 rounded-full" />
                <p className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.4em]">Ledger Flux</p>
              </div>
              <h2 className="text-3xl font-black text-white italic uppercase tracking-tight">Financial Stream</h2>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative group">
                <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-white/20 group-focus-within:text-emerald-500 transition-colors" />
                </div>
                <input
                  type="text"
                  placeholder="FILTER BY ID..."
                  className="h-14 pl-14 pr-8 bg-white/5 border border-white/10 text-white rounded-[24px] focus:border-emerald-500/50 focus:ring-emerald-500/20 transition-all font-bold tracking-widest uppercase text-[10px] min-w-[280px]"
                />
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-white/[0.01]">
                  <th className="text-left py-8 px-10 text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">Transaction Vector</th>
                  <th className="text-left py-8 px-10 text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">Valuation</th>
                  <th className="text-left py-8 px-10 text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">Clearance Status</th>
                  <th className="text-left py-8 px-10 text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">Timestamp</th>
                  <th className="text-center py-8 px-10 text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">Artifacts</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.03]">
                {payments.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-24 text-center">
                      <CreditCard className="w-12 h-12 mx-auto mb-6 text-white/5" />
                      <p className="text-[10px] font-black text-white/10 uppercase tracking-widest italic">No financial movements detected.</p>
                    </td>
                  </tr>
                ) : (
                  payments.map((payment, index) => (
                    <tr key={payment.id} className="group hover:bg-white/[0.03] transition-colors">
                      <td className="py-8 px-10">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/5 group-hover:scale-110 transition-transform">
                            <Layers className="w-4 h-4 text-white/20 group-hover:text-emerald-500 transition-colors" />
                          </div>
                          <div>
                            <p className="text-sm font-black text-white italic tracking-tight">{payment.bookingId?.split('-')[0].toUpperCase() || 'SYS-INV'}</p>
                            <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mt-0.5">Vector ID: {payment.id.split('-')[0].toUpperCase()}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-8 px-10">
                        <div className="flex items-center gap-2">
                          <IndianRupee className="w-3.5 h-3.5 text-emerald-500" />
                          <span className="text-xl font-black text-white italic tracking-tighter leading-none">{payment.amount?.toLocaleString()}</span>
                        </div>
                      </td>
                      <td className="py-8 px-10">
                        <div className={cn(
                          "inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-[9px] font-black uppercase tracking-widest",
                          payment.status === 'completed' || payment.status === 'verified'
                            ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-500"
                            : payment.status === 'pending' || payment.status === 'received'
                              ? "bg-amber-500/10 border-amber-500/20 text-amber-500"
                              : "bg-red-500/10 border-red-500/20 text-red-500"
                        )}>
                          {(payment.status === 'completed' || payment.status === 'verified') && <div className="w-1 h-1 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />}
                          {(payment.status === 'pending' || payment.status === 'received') && <div className="w-1 h-1 rounded-full bg-amber-500 animate-pulse" />}
                          {payment.status.toUpperCase()}
                        </div>
                      </td>
                      <td className="py-8 px-10">
                        <div className="flex items-center gap-3 text-white/40">
                          <Calendar className="w-3.5 h-3.5" />
                          <span className="text-[10px] font-bold tracking-widest uppercase">{new Date(payment.transactionDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        </div>
                      </td>
                      <td className="py-8 px-10">
                        <div className="flex items-center justify-center gap-3">
                          {payment.paymentScreenshot ? (
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button className="h-10 w-10 p-0 bg-white/5 hover:bg-emerald-600 hover:text-white transition-all text-white/40 rounded-xl border border-white/5">
                                  <Eye className="w-4 h-4" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-xl bg-[#050505] border-white/10 p-0 overflow-hidden rounded-[40px] shadow-2xl">
                                <div className="p-8 border-b border-white/5 bg-white/[0.02]">
                                  <div className="flex items-center gap-3">
                                    <ShieldCheck className="w-5 h-5 text-emerald-500" />
                                    <h2 className="text-xl font-black text-white italic uppercase tracking-tight">Security Artifact</h2>
                                  </div>
                                </div>
                                <div className="p-10 flex items-center justify-center bg-black/40">
                                  <img src={payment.paymentScreenshot} alt="Verification Proof" className="max-h-[60vh] object-contain rounded-2xl shadow-3xl border border-white/10" />
                                </div>
                                <div className="p-8 bg-white/[0.02] border-t border-white/5 flex justify-end">
                                  <Button className="h-12 px-8 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-emerald-600/20 group">
                                    <Download className="w-4 h-4 mr-3 group-hover:translate-y-0.5 transition-transform" /> Download Proof
                                  </Button>
                                </div>
                              </DialogContent>
                            </Dialog>
                          ) : (
                            <div className="w-10 h-10 rounded-xl bg-white/[0.01] border border-white/[0.02] flex items-center justify-center">
                              <div className="w-1.5 h-1.5 rounded-full bg-white/5" />
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
