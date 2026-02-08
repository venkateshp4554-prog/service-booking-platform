'use client'

import { Header } from '@/components/header'
import UserReviews from '../dashboard/components/reviews'
import { USER_MENU_ITEMS } from '@/lib/user-menu'

export default function UserReviewsPage() {
  return (
    <div className="flex flex-col min-h-screen relative overflow-x-hidden">
      <Header items={USER_MENU_ITEMS} baseHref="/user/dashboard" />

      {/* Background Image with Overlay */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-black/85 backdrop-blur-[1px]" />
      </div>

      <main className="relative z-10 flex-1 pt-24 pb-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-1 bg-amber-500 rounded-full" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-amber-400">Feedback Matrix</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter italic uppercase leading-tight">
              Service <span className="text-amber-500">Reviews</span>
            </h1>
            <p className="text-white/40 text-sm mt-3 max-w-xl font-medium">
              Documenting your culinary expeditions. Your signal helps calibrate our high-end service grid.
            </p>
          </div>

          <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <UserReviews />
          </div>
        </div>
      </main>
    </div>
  )
}
