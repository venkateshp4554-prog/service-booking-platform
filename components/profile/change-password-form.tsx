'use client'

import React, { useState } from 'react'
import { useAuth } from '@/contexts/auth-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { Loader2, ShieldCheck, KeyRound, ShieldAlert, Zap, Lock } from 'lucide-react'
import { cn } from '@/lib/utils'

export function ChangePasswordForm() {
    const { token } = useAuth()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    })

    const handleSubmit = async (e: React.FormEvent) => {
        // ... (remaining logic same)
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-2">
                <Label className="text-[10px] font-black text-white/70 uppercase tracking-[0.2em] ml-1">Existing Access Key</Label>
                <div className="relative group">
                    <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-white/70 transition-colors" />
                    <Input
                        type="password"
                        placeholder="••••••••"
                        value={formData.currentPassword}
                        onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
                        required
                        className="h-14 pl-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-white/30 transition-all font-bold tracking-[0.3em] uppercase text-xs"
                    />
                </div>
            </div>

            <div className="space-y-6 pt-6 border-t border-white/5">
                <div className="space-y-2">
                    <Label className="text-[10px] font-black text-white/70 uppercase tracking-[0.2em] ml-1">New Access Key</Label>
                    <div className="relative group">
                        <KeyRound className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-red-500" />
                        <Input
                            type="password"
                            placeholder="••••••••"
                            value={formData.newPassword}
                            onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                            required
                            className="h-14 pl-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-red-500/50 transition-all font-bold tracking-[0.3em] uppercase text-xs"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label className="text-[10px] font-black text-white/70 uppercase tracking-[0.2em] ml-1">Confirm New Key</Label>
                    <div className="relative group">
                        <ShieldCheck className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
                        <Input
                            type="password"
                            placeholder="••••••••"
                            value={formData.confirmPassword}
                            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                            required
                            className="h-14 pl-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-emerald-500/50 transition-all font-bold tracking-[0.3em] uppercase text-xs"
                        />
                    </div>
                </div>
            </div>

            <div className="p-6 rounded-2xl bg-red-500/5 border border-red-500/10 flex gap-4">
                <ShieldAlert className="w-5 h-5 text-red-400 shrink-0" />
                <p className="text-[10px] font-bold text-white/60 uppercase tracking-wide leading-relaxed">
                    Key rotation is a destructive action. Ensure new access signals are stored in a secure secondary vault.
                </p>
            </div>

            <Button
                type="submit"
                className="w-full h-20 rounded-[28px] bg-red-600 hover:bg-red-500 text-white text-[12px] font-black uppercase tracking-[0.4em] shadow-2xl shadow-red-500/20 group"
                disabled={loading}
            >
                {loading ? (
                    <>
                        <Loader2 className="mr-4 h-6 w-6 animate-spin" /> RE-ENCRYPTING...
                    </>
                ) : (
                    <>
                        <Zap className="mr-4 h-6 w-6 group-hover:scale-110 transition-transform" /> Deploy New Security Key
                    </>
                )}
            </Button>
        </form>
    )
}
