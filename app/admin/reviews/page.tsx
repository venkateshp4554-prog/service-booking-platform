'use client'

import { Header } from '@/components/header'
import AdminReviews from '../dashboard/components/reviews'
import { MessageSquare, ShieldCheck } from 'lucide-react'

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

export default function AdminReviewsPage() {
  return (
    <div className="flex flex-col min-h-screen relative overflow-x-hidden">
      <Header items={ADMIN_MENU_ITEMS} baseHref="/admin/dashboard" />

      {/* Background Image with Overlay */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1551288049-bbbda536ad0a?auto=format&fit=crop&q=80')`,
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
                <div className="w-8 h-1 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-400">Sentiment Oversight</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter italic uppercase leading-none">
                Sentiment <span className="text-blue-500">Matrix</span>
              </h1>
              <p className="text-white/40 text-sm max-w-xl font-medium leading-relaxed">
                Monitor and moderate global reputation signals. Ensure platform-wide feedback integrity and manage the institutional sentiment repository with granular visibility controls.
              </p>
            </div>
          </div>

          <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <AdminReviews />
          </div>
        </div>
      </main>
    </div>
  )
}
