'use client'

import { Header } from '@/components/header'
import { CATERER_MENU_ITEMS } from '@/lib/caterer-menu'
import { ChangePasswordForm } from '@/components/profile/change-password-form'
import { ArrowLeft, ShieldAlert } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function ChangePasswordPage() {
    const router = useRouter()

    return (
        <div className="flex flex-col min-h-screen relative overflow-x-hidden">
            <Header items={CATERER_MENU_ITEMS} baseHref="/caterer/dashboard" />

            {/* Background Image with Overlay */}
            <div
                className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80')`,
                }}
            >
                <div className="absolute inset-0 bg-black/92 backdrop-blur-[4px]" />
            </div>

            <main className="relative z-10 flex-1 pt-24 pb-12 px-4 md:px-8">
                <div className="max-w-2xl mx-auto">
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
                                    <div className="w-6 h-1 bg-red-500 rounded-full" />
                                    <p className="text-[10px] font-black text-red-400 uppercase tracking-[0.4em]">Security Deployment</p>
                                </div>
                                <h1 className="text-4xl font-black text-white italic uppercase tracking-tighter">Access <span className="text-red-500">Security</span></h1>
                            </div>
                        </div>
                    </div>

                    <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
                        <ChangePasswordForm />
                    </div>
                </div>
            </main>
        </div>
    )
}
