'use client'

import { Header } from '@/components/header'
import { USER_MENU_ITEMS } from '@/lib/user-menu'
import { EditProfileForm } from '@/components/profile/edit-profile-form'
import { UserCircle, BadgeCheck } from 'lucide-react'

export default function UserEditProfilePage() {
    return (
        <div className="flex flex-col min-h-screen relative overflow-x-hidden">
            <Header items={USER_MENU_ITEMS} baseHref="/user/dashboard" />

            {/* Background Image with Overlay */}
            <div
                className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80')`,
                }}
            >
                <div className="absolute inset-0 bg-black/90 backdrop-blur-[2px]" />
            </div>

            <main className="relative z-10 flex-1 pt-24 pb-12 px-4 md:px-8 flex items-center justify-center">
                <div className="w-full max-w-2xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
                    <div className="mb-10 text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-blue-600/20 border border-blue-500/30 mb-6">
                            <UserCircle className="w-8 h-8 text-blue-400" />
                        </div>
                        <h1 className="text-4xl font-black text-white tracking-tighter italic uppercase mb-3">
                            Profile <span className="text-blue-500">Modifier</span>
                        </h1>
                        <p className="text-white/70 text-[11px] font-bold uppercase tracking-widest">
                            Update your identity parameters across the CaterX network.
                        </p>
                    </div>

                    <div className="glass-card p-8 md:p-12 rounded-[40px] border-white/10 shadow-2xl">
                        <div className="flex items-center gap-3 mb-10 border-b border-white/5 pb-6">
                            <BadgeCheck className="w-5 h-5 text-emerald-500" />
                            <span className="text-[10px] font-black text-white/80 uppercase tracking-widest">Verified Identity Synchronization</span>
                        </div>
                        <EditProfileForm />
                    </div>

                    <div className="mt-8 text-center">
                        <p className="text-[9px] font-black text-white/30 uppercase tracking-[0.4em]">ServiceX Identity Layer</p>
                    </div>
                </div>
            </main>
        </div>
    )
}
