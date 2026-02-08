'use client'

import { Header } from '@/components/header'
import { CardContent } from '@/components/ui/card'
import { USER_MENU_ITEMS } from '@/lib/user-menu'
import { Mail, Phone, MapPin, Globe, Headphones, Clock, Info } from 'lucide-react'

export default function UserContactSupportPage() {
    return (
        <div className="flex flex-col min-h-screen relative overflow-x-hidden">
            <Header items={USER_MENU_ITEMS} baseHref="/user/dashboard" />

            {/* Background Image with Overlay */}
            <div
                className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1534536281715-e28d76689b4d?auto=format&fit=crop&q=80')`,
                }}
            >
                <div className="absolute inset-0 bg-black/90 backdrop-blur-[2px]" />
            </div>

            <main className="relative z-10 flex-1 pt-24 pb-12 px-4 md:px-8 flex items-center justify-center">
                <div className="w-full max-w-2xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
                    <div className="mb-10 text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-blue-600/20 border border-blue-500/30 mb-6">
                            <Headphones className="w-8 h-8 text-blue-400" />
                        </div>
                        <h1 className="text-4xl font-black text-white tracking-tighter italic uppercase mb-3">
                            Support <span className="text-blue-500">Uplink</span>
                        </h1>
                        <p className="text-white/70 text-[11px] font-bold uppercase tracking-widest">
                            Direct communication channels with the CaterX Command Center.
                        </p>
                    </div>

                    <div className="glass-card p-8 md:p-12 rounded-[40px] border-white/10 shadow-2xl space-y-8">
                        <div className="grid gap-6">
                            <div className="group relative overflow-hidden rounded-[32px] bg-white/[0.03] border border-white/5 p-8 transition-all hover:bg-white/[0.05] hover:border-white/10">
                                <div className="flex items-start gap-6">
                                    <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 shrink-0">
                                        <Phone className="w-6 h-6" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between mb-1">
                                            <h3 className="text-xs font-black text-white/40 uppercase tracking-widest">Voice Terminal</h3>
                                            <span className="text-[8px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full uppercase">Operational</span>
                                        </div>
                                        <p className="text-xl font-black text-white tracking-tight italic">+91 98765 43210</p>
                                        <div className="mt-4 flex items-center gap-2">
                                            <Clock className="w-3 h-3 text-white/30" />
                                            <p className="text-[10px] font-bold text-white/60 uppercase tracking-wide">Mon - Sat, 0900 - 1800 IST</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="group relative overflow-hidden rounded-[32px] bg-white/[0.03] border border-white/5 p-8 transition-all hover:bg-white/[0.05] hover:border-white/10">
                                <div className="flex items-start gap-6">
                                    <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500 shrink-0">
                                        <Mail className="w-6 h-6" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between mb-1">
                                            <h3 className="text-xs font-black text-white/40 uppercase tracking-widest">Neural Dispatch</h3>
                                            <span className="text-[8px] font-bold text-blue-500 bg-blue-500/10 px-2 py-0.5 rounded-full uppercase">High Priority</span>
                                        </div>
                                        <p className="text-xl font-black text-white tracking-tight italic">support@caterx.com</p>
                                        <div className="mt-4 flex items-center gap-2">
                                            <Info className="w-3 h-3 text-white/30" />
                                            <p className="text-[10px] font-bold text-white/60 uppercase tracking-wide">24/7 Response window &lt; 2h</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="group relative overflow-hidden rounded-[32px] bg-white/[0.03] border border-white/5 p-8 transition-all hover:bg-white/[0.05] hover:border-white/10">
                                <div className="flex items-start gap-6">
                                    <div className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-500 shrink-0">
                                        <MapPin className="w-6 h-6" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between mb-1">
                                            <h3 className="text-xs font-black text-white/40 uppercase tracking-widest">HQ Coordinates</h3>
                                        </div>
                                        <p className="text-sm font-bold text-white leading-relaxed">
                                            123, Tech Plaza, Silicon Valley<br />
                                            Hyderabad, Telangana - 500081
                                        </p>
                                        <div className="mt-4 flex items-center gap-2">
                                            <Globe className="w-3 h-3 text-white/30" />
                                            <p className="text-[10px] font-bold text-white/60 uppercase tracking-wide">Global Logistics Hub</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 text-center">
                        <p className="text-[9px] font-black text-white/30 uppercase tracking-[0.4em]">CaterX Communications Layer</p>
                    </div>
                </div>
            </main>
        </div>
    )
}
