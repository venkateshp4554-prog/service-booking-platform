'use client'

import { Header } from '@/components/header'
import { USER_MENU_ITEMS } from '@/lib/user-menu'
import { ChangePasswordForm } from '@/components/profile/change-password-form'
import { ShieldCheck, Lock } from 'lucide-react'

export default function UserChangePasswordPage() {
    return (
        <div className="flex flex-col min-h-screen relative overflow-x-hidden">
            <Header items={USER_MENU_ITEMS} baseHref="/user/dashboard" />

            {/* Background Image with Overlay */}
            <div
                className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80')`,
                }}
            >
                <div className="absolute inset-0 bg-black/90 backdrop-blur-[2px]" />
            </div>

            <main className="relative z-10 flex-1 pt-24 pb-12 px-4 md:px-8 flex items-center justify-center">
                <div className="w-full max-w-md animate-in fade-in slide-in-from-bottom-8 duration-1000">
                    <div className="mb-10 text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-blue-600/20 border border-blue-500/30 mb-6">
                            <Lock className="w-8 h-8 text-blue-500" />
                        </div>
                        <h1 className="text-4xl font-black text-white tracking-tighter italic uppercase mb-3">
                            Security <span className="text-blue-500">Vault</span>
                        </h1>
                        <p className="text-white/70 text-[11px] font-bold uppercase tracking-widest">
                            Update your access credentials to secure the grid.
                        </p>
                    </div>

                    <div className="glass-card p-8 md:p-10 rounded-[40px] border-white/10 shadow-2xl">
                        <div className="flex items-center gap-3 mb-8 border-b border-white/5 pb-6">
                            <ShieldCheck className="w-5 h-5 text-emerald-500" />
                            <span className="text-[10px] font-black text-white/80 uppercase tracking-widest">Encryption Protocol V4.0</span>
                        </div>
                        <ChangePasswordForm />
                    </div>

                    <div className="mt-8 text-center">
                        <p className="text-[9px] font-black text-white/30 uppercase tracking-[0.4em]">ServiceX Security Layer</p>
                    </div>
                </div>
            </main>
        </div>
    )
}
