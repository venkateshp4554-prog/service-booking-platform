'use client'

import { Header } from '@/components/header'
import CatererReviews from '../dashboard/components/reviews'
import { CATERER_MENU_ITEMS } from '@/lib/caterer-menu'
import { Star, MessageSquare } from 'lucide-react'

export default function CatererReviewsPage() {
  return (
    <div className="flex flex-col min-h-screen relative overflow-x-hidden">
      <Header items={CATERER_MENU_ITEMS} baseHref="/caterer/dashboard" />

      {/* Background Image with Overlay */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1540331547168-8b63109225b7?auto=format&fit=crop&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-black/92 backdrop-blur-[2px]" />
      </div>

      <main className="relative z-10 flex-1 pt-24 pb-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="mb-12 animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-1 bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-400">Reputation Intelligence</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter italic uppercase leading-none">
                Sentiment <span className="text-emerald-500">Analytics</span>
              </h1>
              <p className="text-white/40 text-sm max-w-xl font-medium leading-relaxed">
                Analyze operational feedback and reputation metrics. Curate your public sentiment signals and monitor customer resonance across your service portfolio.
              </p>
            </div>
          </div>

          <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <CatererReviews />
          </div>
        </div>
      </main>
    </div>
  )
}
