'use client'

import { Header } from '@/components/header'
import { CATERER_MENU_ITEMS } from '@/lib/caterer-menu'
import { Mail, Phone, MapPin, ArrowLeft, MessageSquare, Clock, Globe } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function CatererContactSupportPage() {
    const router = useRouter()

    return (
        <div className="flex flex-col min-h-screen relative overflow-x-hidden">
            <Header items={CATERER_MENU_ITEMS} baseHref="/caterer/dashboard" />

            {/* Background Image with Overlay */}
            <div
                className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80')`,
                }}
            >
                <div className="absolute inset-0 bg-black/92 backdrop-blur-[2px]" />
            </div>

            <main className="relative z-10 flex-1 pt-24 pb-12 px-4 md:px-8">
                <div className="max-w-4xl mx-auto">
                    {/* Header Section */}
                    <div className="mb-12 animate-in fade-in slide-in-from-left-8 duration-700">
                        <div className="flex items-center gap-4 mb-8">
                            <button
                                onClick={() => router.back()}
                                className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center hover:bg-white/10 transition-all group"
                            >
                                <ArrowLeft className="w-5 h-5 text-white/40 group-hover:text-white transition-colors" />
                            </button>
                            <div className="space-y-1">
                                <div className="flex items-center gap-3">
                                    <div className="w-6 h-1 bg-blue-500 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
                                    <p className="text-[10px] font-black text-blue-400 uppercase tracking-[0.4em]">Operational Support</p>
                                </div>
                                <h1 className="text-4xl font-black text-white italic uppercase tracking-tighter">Support <span className="text-blue-500">Channels</span></h1>
                            </div>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                        <div className="glass-card p-10 rounded-[40px] border-white/10 bg-white/[0.02] relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity">
                                <Phone className="w-20 h-20 text-emerald-500" />
                            </div>
                            <div className="space-y-8">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500">
                                        <Phone className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Voice Protocol</p>
                                        <h3 className="text-xl font-black text-white italic uppercase tracking-tight">Partner Hotline</h3>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <p className="text-2xl font-black text-emerald-400 tracking-widest uppercase">+91 98765 43211</p>
                                    <div className="flex items-center gap-3 text-[10px] font-bold text-white/40 uppercase tracking-widest">
                                        <Clock className="w-4 h-4 text-emerald-500/50" /> Mon - Sun, 08:00 - 22:00 IST
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="glass-card p-10 rounded-[40px] border-white/10 bg-white/[0.02] relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity">
                                <Mail className="w-20 h-20 text-blue-500" />
                            </div>
                            <div className="space-y-8">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500">
                                        <Mail className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Data Protocol</p>
                                        <h3 className="text-xl font-black text-white italic uppercase tracking-tight">Email Registry</h3>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <p className="text-2xl font-black text-blue-400 tracking-widest uppercase">PARTNERS@SERVICEX.COM</p>
                                    <div className="flex items-center gap-3 text-[10px] font-bold text-white/40 uppercase tracking-widest">
                                        <Clock className="w-4 h-4 text-blue-500/50" /> Priority response within 60m
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="md:col-span-2 glass-card p-10 rounded-[40px] border-white/10 bg-white/[0.02] relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity">
                                <MapPin className="w-20 h-20 text-white" />
                            </div>
                            <div className="flex flex-col md:flex-row gap-12">
                                <div className="space-y-8 flex-1">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60">
                                            <Globe className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Nexus Point</p>
                                            <h3 className="text-xl font-black text-white italic uppercase tracking-tight">Executive HQ</h3>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <p className="text-sm font-bold text-white/60 leading-relaxed tracking-wide uppercase italic">
                                            123, Tech Plaza, Silicon Valley Sector-14<br />
                                            Hyderabad, Telangana - 500081, India
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-end">
                                    <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 text-[8px] font-black text-white/20 uppercase tracking-[0.5em] italic">
                                        Operational coordinates verified
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
