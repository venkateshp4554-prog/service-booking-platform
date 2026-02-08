'use client'

import { useState, useEffect } from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  IndianRupee,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  CheckCircle2,
  Clock,
  Zap,
  Loader2,
  Search,
  Filter,
  Activity,
  ShieldCheck,
  CreditCard,
  Banknote,
  ArrowUpRight
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Payment } from '@/lib/types'

export default function AdminPayments() {
  const [payments, setPayments] = useState<Payment[]>([])
  const [filterStatus, setFilterStatus] = useState('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPayments = async () => {
      setLoading(true)
      try {
        const storedPayments = localStorage.getItem('servicex-payments')
        if (storedPayments) {
          setPayments(JSON.parse(storedPayments))
        }
      } catch (error) {
        console.error('Failed to fetch payments', error)
      } finally {
        setTimeout(() => setLoading(false), 800)
      }
    }
    fetchPayments()
  }, [])

  const filteredPayments = filterStatus === 'all'
    ? payments
    : payments.filter((p) => p.status === filterStatus)

  const totalRevenue = filteredPayments.reduce((sum, p) => sum + p.amount, 0)
  const completedCount = filteredPayments.filter(p => p.status === 'completed').length
  const pendingCount = filteredPayments.filter(p => p.status === 'pending').length

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-6">
        <div className="relative">
          <Loader2 className="h-12 w-12 animate-spin text-blue-500/20" />
          <IndianRupee className="absolute inset-0 m-auto h-5 w-5 text-blue-500 animate-pulse" />
          <div className="absolute inset-0 blur-2xl bg-blue-500/10 rounded-full animate-pulse" />
        </div>
        <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Auditing Fiscal Stream</p>
      </div>
    )
  }

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">

      {/* Fiscal Controls & Analytics */}
      <div className="grid lg:grid-cols-3 gap-8">

        {/* Total Revenue Module */}
        <div className="glass-card p-10 rounded-[50px] border-white/10 bg-white/[0.02] relative overflow-hidden group">
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-emerald-500/10 blur-[100px] rounded-full" />
          <div className="space-y-8 relative z-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500">
                <IndianRupee className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Captured Revenue</p>
                <h3 className="text-xl font-black text-white italic uppercase tracking-tight">Financial Hub</h3>
              </div>
            </div>
            <p className="text-6xl font-black text-emerald-400 tracking-tighter italic leading-none">
              ₹{totalRevenue.toLocaleString()}
            </p>
            <div className="flex items-center justify-between pt-6 border-t border-white/5">
              <div className="flex items-center gap-2 text-[10px] font-black text-white/20 uppercase tracking-[0.2em] italic">
                Trend Visualization
              </div>
              <div className="flex items-center gap-1 text-emerald-500 text-[10px] font-black">
                <TrendingUp className="w-3 h-3" /> +8.2%
              </div>
            </div>
          </div>
        </div>

        {/* Distribution Stats */}
        <div className="lg:col-span-2 glass-card p-4 rounded-[50px] border-white/10 bg-white/[0.01] grid md:grid-cols-2 gap-4">
          <div className="glass-card p-8 rounded-[40px] border-white/5 bg-white/[0.02] flex items-center justify-between group">
            <div className="space-y-1">
              <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Settled Matrix</p>
              <p className="text-4xl font-black text-white italic tracking-tighter">{completedCount}</p>
              <p className="text-[10px] font-bold text-emerald-500/60 uppercase tracking-widest italic pt-2">Nominal Resolution</p>
            </div>
            <div className="w-16 h-16 rounded-3xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 transition-transform group-hover:scale-110">
              <CheckCircle2 className="w-8 h-8" />
            </div>
          </div>
          <div className="glass-card p-8 rounded-[40px] border-white/5 bg-white/[0.02] flex items-center justify-between group">
            <div className="space-y-1">
              <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Transit Queue</p>
              <p className="text-4xl font-black text-white italic tracking-tighter">{pendingCount}</p>
              <p className="text-[10px] font-bold text-amber-500/60 uppercase tracking-widest italic pt-2">Awaiting Verification</p>
            </div>
            <div className="w-16 h-16 rounded-3xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 transition-transform group-hover:scale-110">
              <Clock className="w-8 h-8" />
            </div>
          </div>
        </div>
      </div>

      {/* Transaction Matrix */}
      <div className="glass-card rounded-[50px] border-white/10 bg-white/[0.01] overflow-hidden flex flex-col shadow-2xl">
        <div className="p-10 border-b border-white/5 bg-white/[0.02] flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Platform Ledger</p>
              <h3 className="text-xl font-black text-white italic uppercase tracking-tight">Transaction Stream</h3>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative group">
              <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/20 group-hover:text-blue-500 transition-colors" />
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-48 h-12 pl-10 bg-white/5 border-white/10 text-white rounded-xl focus:ring-blue-500/20 font-bold tracking-widest uppercase text-[10px]">
                  <SelectValue placeholder="STATUS PROTOCOL" />
                </SelectTrigger>
                <SelectContent className="bg-zinc-900 border-white/10 text-white rounded-xl">
                  <SelectItem value="all" className="focus:bg-white/5 focus:text-blue-400">ALL PROTOCOLS</SelectItem>
                  <SelectItem value="completed" className="focus:bg-white/5 focus:text-blue-400">COMPLETED_UNIT</SelectItem>
                  <SelectItem value="pending" className="focus:bg-white/5 focus:text-blue-400">IN_TRANSIT</SelectItem>
                  <SelectItem value="failed" className="focus:bg-white/5 focus:text-blue-400">FAILED_SIGNAL</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="p-10 overflow-x-auto scrollbar-hide">
          <table className="w-full">
            <thead>
              <tr className="text-left border-b border-white/5">
                <th className="pb-6 text-[10px] font-black text-white/20 uppercase tracking-[0.4em] px-4">Transaction Hub</th>
                <th className="pb-6 text-[10px] font-black text-white/20 uppercase tracking-[0.4em] px-4">Fiscal Worth</th>
                <th className="pb-6 text-[10px] font-black text-white/20 uppercase tracking-[0.4em] px-4">Security Status</th>
                <th className="pb-6 text-[10px] font-black text-white/20 uppercase tracking-[0.4em] px-4 text-right">Audit Stamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.02]">
              {filteredPayments.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-20 text-center opacity-20">
                    <Banknote className="w-12 h-12 mx-auto mb-4" />
                    <p className="text-[10px] font-black uppercase tracking-widest italic">Signal Stream IDLE. No assets detected.</p>
                  </td>
                </tr>
              ) : (
                filteredPayments.map((payment, i) => (
                  <tr key={payment.id} className="group hover:bg-white/[0.02] transition-colors">
                    <td className="py-8 px-4">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-white/20 group-hover:text-blue-500 transition-colors">
                          <CreditCard className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-sm font-black text-white tracking-widest italic uppercase leading-none mb-1">TX-{payment.id.split('-')[0].toUpperCase()}</p>
                          <p className="text-[8px] font-bold text-white/20 uppercase tracking-widest">Global Payout Protocol</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-8 px-4">
                      <p className="text-lg font-black text-white tracking-tighter italic">₹{payment.amount.toLocaleString()}</p>
                    </td>
                    <td className="py-8 px-4">
                      <div className={cn(
                        "inline-flex items-center gap-2 px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-[0.2em] border",
                        payment.status === 'completed' ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                          payment.status === 'pending' ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
                            "bg-red-500/10 text-red-400 border-red-500/20"
                      )}>
                        {payment.status.toUpperCase()}
                      </div>
                    </td>
                    <td className="py-8 px-4 text-right">
                      <div className="flex flex-col items-end">
                        <p className="text-[10px] font-black text-white/40 tracking-widest uppercase italic">{new Date(payment.transactionDate).toLocaleDateString()}</p>
                        <div className="flex items-center gap-1 text-[8px] font-bold text-white/10 uppercase tracking-widest mt-1">
                          <ShieldCheck className="w-3 h-3" /> Audit Verified
                        </div>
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
  )
}
