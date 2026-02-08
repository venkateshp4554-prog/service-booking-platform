'use client'

import { Header } from '@/components/header'
import CatererPayments from '../dashboard/components/payments'
import { CATERER_MENU_ITEMS } from '@/lib/caterer-menu'
import { TrendingUp, Wallet } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'

export default function CatererPaymentsPage() {
  const router = useRouter()

  return (
    <div className="flex flex-col min-h-screen relative overflow-x-hidden">
      <Header items={CATERER_MENU_ITEMS} baseHref="/caterer/dashboard" />

      {/* Background Image with Overlay */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-black/90 backdrop-blur-[2px]" />
      </div>

      <main className="relative z-10 flex-1 pt-24 pb-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="mb-12 animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-1 bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-400">Fiscal Intelligence</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter italic uppercase leading-none">
                  Revenue <span className="text-emerald-500">Analytics</span>
                </h1>
                <p className="text-white/40 text-sm max-w-xl font-medium leading-relaxed">
                  Monitor your capital flow and settlement metrics. Execute financial analysis and manage your operational treasury through high-fidelity data streams.
                </p>
              </div>

              <div className="flex items-center gap-4">
                <Button
                  onClick={() => router.push('/caterer/payments/setup')}
                  className="h-14 px-8 bg-white/5 hover:bg-white/10 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] border border-white/5 group"
                >
                  <Wallet className="w-4 h-4 mr-3 group-hover:scale-110 transition-transform" /> Payment Protocols
                </Button>
              </div>
            </div>
          </div>

          <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <CatererPayments />
          </div>
        </div>
      </main>
    </div>
  )
}
