'use client'

import { Header } from '@/components/header'
import CatererBookings from '../../dashboard/components/bookings'
import { CATERER_MENU_ITEMS } from '@/lib/caterer-menu'
import { History as HistoryIcon } from 'lucide-react'

export default function CatererBookingHistoryPage() {
    return (
        <div className="flex flex-col min-h-screen relative overflow-x-hidden">
            <Header items={CATERER_MENU_ITEMS} baseHref="/caterer/dashboard" />

            {/* Background Image with Overlay */}
            <div
                className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80')`,
                }}
            >
                <div className="absolute inset-0 bg-black/90 backdrop-blur-[2px]" />
            </div>

            <main className="relative z-10 flex-1 pt-24 pb-12 px-4 md:px-8">
                <div className="max-w-7xl mx-auto">
                    {/* Header Section */}
                    <div className="mb-12 animate-in fade-in slide-in-from-left-8 duration-700">
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-1 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-400">Archives Registry</span>
                            </div>
                            <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter italic uppercase leading-none">
                                Historical <span className="text-blue-500">Database</span>
                            </h1>
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                <p className="text-white/40 text-sm max-w-xl font-medium leading-relaxed">
                                    Comprehensive audit trail of all previous deployments. Review past performance metrics and settlement records for operational analysis.
                                </p>
                                <div className="glass-card px-6 py-3 rounded-2xl border-white/5 flex items-center gap-3 bg-white/[0.02]">
                                    <HistoryIcon className="w-4 h-4 text-blue-500" />
                                    <span className="text-[10px] font-black uppercase tracking-widest text-blue-400">Vault Access</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
                        <CatererBookings type="history" />
                    </div>
                </div>
            </main>
        </div>
    )
}
