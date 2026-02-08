'use client'

import { Header } from '@/components/header'
import UserProfile from '../dashboard/components/profile'
import { USER_MENU_ITEMS } from '@/lib/user-menu'

export default function UserProfilePage() {
  return (
    <div className="flex flex-col min-h-screen relative overflow-x-hidden">
      <Header items={USER_MENU_ITEMS} baseHref="/user/dashboard" />

      {/* Background Image with Overlay */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-black/85 backdrop-blur-[1px]" />
      </div>

      <main className="relative z-10 flex-1 pt-24 pb-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-1 bg-slate-400 rounded-full" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Identity Matrix</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter italic uppercase leading-tight">
              User <span className="text-slate-400">Profile</span>
            </h1>
            <p className="text-white/70 text-sm mt-3 max-w-xl font-medium">
              Managing your personal credentials and operational preferences within the ServiceX ecosystem.
            </p>
          </div>

          <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <UserProfile />
          </div>
        </div>
      </main>
    </div>
  )
}
