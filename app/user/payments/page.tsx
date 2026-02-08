'use client'

import { useState, useEffect } from 'react'
import { Header } from '@/components/header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { USER_MENU_ITEMS } from '@/lib/user-menu'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { api } from '@/lib/api'
import { Loader2, Receipt, ExternalLink } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export default function UserPaymentsPage() {
  const [payments, setPayments] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const data = await api.payments.getAll()
        setPayments(data)
      } catch (error) {
        console.error('Failed to fetch payments:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchPayments()
  }, [])

  return (
    <div className="flex flex-col min-h-screen relative overflow-x-hidden">
      <Header items={USER_MENU_ITEMS} baseHref="/user/dashboard" />

      {/* Background Image with Overlay */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-black/85 backdrop-blur-[1px]" />
      </div>

      <main className="relative z-10 flex-1 pt-24 pb-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-1 bg-emerald-500 rounded-full" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400">Ledger Control</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter italic uppercase leading-tight">
              Payment <span className="text-emerald-500">History</span>
            </h1>
            <p className="text-white/70 text-sm mt-3 max-w-xl font-medium">
              Monitoring financial settlements and historical transaction logs across the ServiceX grid.
            </p>
          </div>

          <div className="glass-card rounded-[40px] border-white/10 overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="p-8 border-b border-white/5 bg-white/[0.02]">
              <h2 className="text-[11px] font-black text-white uppercase tracking-widest">Transaction Archives</h2>
            </div>
            <div className="p-0">
              {loading ? (
                <div className="py-32 flex flex-col items-center justify-center gap-6">
                  <div className="relative">
                    <Loader2 className="h-16 w-16 animate-spin text-emerald-500" />
                    <div className="absolute inset-0 blur-2xl bg-emerald-500/20 rounded-full animate-pulse" />
                  </div>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/50">Decrypting Ledgers...</p>
                </div>
              ) : payments.length === 0 ? (
                <div className="py-32 text-center space-y-4">
                  <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto border border-white/5 opacity-20">
                    <Receipt className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-white/50 text-[10px] font-black uppercase tracking-widest">No financial records detected.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader className="bg-white/[0.01]">
                      <TableRow className="border-white/5 hover:bg-transparent">
                        <TableHead className="text-[9px] font-black text-white/60 uppercase tracking-widest py-6 px-8">Reference ID</TableHead>
                        <TableHead className="text-[9px] font-black text-white/60 uppercase tracking-widest py-6 px-8">Operational Service</TableHead>
                        <TableHead className="text-[9px] font-black text-white/60 uppercase tracking-widest py-6 px-8">Settlement Date</TableHead>
                        <TableHead className="text-[9px] font-black text-white/60 uppercase tracking-widest py-6 px-8">Valuation</TableHead>
                        <TableHead className="text-[9px] font-black text-white/60 uppercase tracking-widest py-6 px-8">Status</TableHead>
                        <TableHead className="text-[9px] font-black text-white/60 uppercase tracking-widest py-6 px-8 text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {payments.map((payment: any) => (
                        <TableRow key={payment.id} className="border-white/5 hover:bg-white/[0.02] transition-colors group">
                          <TableCell className="py-6 px-8 font-mono text-[10px] text-white/70 uppercase font-bold">{payment.id.substring(0, 12)}</TableCell>
                          <TableCell className="py-6 px-8">
                            <div className="font-black text-white italic uppercase text-sm group-hover:text-emerald-400 transition-colors">
                              {payment.booking?.serviceName || 'Global Subscription'}
                            </div>
                            <div className="text-[9px] text-white/50 font-bold uppercase tracking-widest mt-0.5">Order Path: {payment.bookingId.substring(0, 8)}</div>
                          </TableCell>
                          <TableCell className="py-6 px-8 text-[11px] font-bold text-white/80 uppercase">{new Date(payment.transactionDate).toLocaleDateString()}</TableCell>
                          <TableCell className="py-6 px-8 font-black text-white text-base italic">₹{payment.amount.toLocaleString()}</TableCell>
                          <TableCell className="py-6 px-8">
                            <div className={cn(
                              "inline-flex items-center px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest",
                              payment.status === 'completed' ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                            )}>
                              {payment.status}
                            </div>
                          </TableCell>
                          <TableCell className="py-6 px-8 text-right">
                            <Link
                              href={`/user/bookings/${payment.bookingId}`}
                              className="inline-flex items-center text-[10px] font-black uppercase tracking-widest text-blue-400 hover:text-blue-300 transition-colors gap-2"
                            >
                              Telemetry <ExternalLink className="w-3 h-3" />
                            </Link>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
