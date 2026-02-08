'use client'

import { useState, useEffect } from 'react'
import { Header } from '@/components/header'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { CATERER_MENU_ITEMS } from '@/lib/caterer-menu'
import { api } from '@/lib/api'
import { toast } from 'sonner'
import {
    Building2,
    CreditCard,
    QrCode,
    Save,
    Loader2,
    ShieldCheck,
    Zap,
    ArrowLeft,
    Banknote,
    Smartphone,
    Info
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'

export default function CatererPaymentSetupPage() {
    const router = useRouter()
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [formData, setFormData] = useState({
        upiId: '',
        bankName: '',
        accountNumber: '',
        ifscCode: ''
    })

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const profile = await api.profile.get()
                setFormData({
                    upiId: profile.upiId || '',
                    bankName: profile.bankName || '',
                    accountNumber: profile.accountNumber || '',
                    ifscCode: profile.ifscCode || ''
                })
            } catch (error) {
                console.error('Failed to fetch profile:', error)
                toast.error('Failed to load financial settings')
            } finally {
                setLoading(false)
            }
        }
        fetchProfile()
    }, [])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSaving(true)
        try {
            await api.profile.update(formData)
            toast.success('Financial protocols updated successfully')
        } catch (error) {
            console.error('Failed to update payment settings:', error)
            toast.error('Failed to synchronize registry')
        } finally {
            setSaving(false)
        }
    }

    if (loading) {
        return (
            <div className="flex flex-col min-h-screen relative overflow-x-hidden">
                <Header items={CATERER_MENU_ITEMS} baseHref="/caterer/dashboard" />
                <div className="flex-1 flex items-center justify-center">
                    <Loader2 className="w-8 h-8 animate-spin text-emerald-500" />
                </div>
            </div>
        )
    }

    return (
        <div className="flex flex-col min-h-screen relative overflow-x-hidden">
            <Header items={CATERER_MENU_ITEMS} baseHref="/caterer/dashboard" />

            {/* Background Image with Overlay */}
            <div
                className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80')`,
                }}
            >
                <div className="absolute inset-0 bg-black/92 backdrop-blur-[4px]" />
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
                                    <div className="w-6 h-1 bg-emerald-500 rounded-full" />
                                    <p className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.4em]">Settlement Config</p>
                                </div>
                                <h1 className="text-4xl font-black text-white italic uppercase tracking-tighter">Payment <span className="text-emerald-500">Protocols</span></h1>
                            </div>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                        <div className="grid md:grid-cols-2 gap-8">
                            {/* UPI Section */}
                            <div className="glass-card rounded-[40px] border-white/10 overflow-hidden relative group h-full">
                                <div className="absolute top-0 left-0 w-full h-1 bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.3)]" />
                                <div className="p-8 border-b border-white/5 bg-white/[0.02]">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500">
                                            <Smartphone className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-white/20 uppercase tracking-widest">Digital Terminal</p>
                                            <h2 className="text-xl font-black text-white italic uppercase tracking-tight">UPI Protocol</h2>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-8 space-y-6 bg-white/[0.01]">
                                    <div className="space-y-2">
                                        <Label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-1">Universal Payment ID</Label>
                                        <Input
                                            placeholder="USERNAME@BANK-ID"
                                            value={formData.upiId}
                                            onChange={(e) => setFormData({ ...formData, upiId: e.target.value })}
                                            className="h-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-blue-500/50 transition-all font-bold tracking-widest uppercase text-sm px-6"
                                        />
                                    </div>
                                    <div className="p-4 rounded-2xl bg-blue-500/5 border border-blue-500/10 flex gap-4">
                                        <Info className="w-5 h-5 text-blue-400 shrink-0" />
                                        <p className="text-[10px] font-bold text-white/30 uppercase tracking-wide leading-relaxed">
                                            Deployment of this ID enables real-time mobile settlements. Ensure visual verification in your secondary terminal.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Bank Section */}
                            <div className="glass-card rounded-[40px] border-white/10 overflow-hidden relative group h-full">
                                <div className="absolute top-0 left-0 w-full h-1 bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.3)]" />
                                <div className="p-8 border-b border-white/5 bg-white/[0.02]">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-500">
                                            <Building2 className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-white/20 uppercase tracking-widest">Institutional Layer</p>
                                            <h2 className="text-xl font-black text-white italic uppercase tracking-tight">Bank Network</h2>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-8 space-y-6 bg-white/[0.01]">
                                    <div className="space-y-4">
                                        <div className="space-y-2">
                                            <Label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-1">Network Provider</Label>
                                            <Input
                                                placeholder="e.g. HDFC SYSTEMS"
                                                value={formData.bankName}
                                                onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                                                className="h-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-purple-500/50 transition-all font-bold tracking-widest uppercase text-xs px-6"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-1">IFSC Routing Code</Label>
                                            <Input
                                                placeholder="e.g. HDFC0001234"
                                                value={formData.ifscCode}
                                                onChange={(e) => setFormData({ ...formData, ifscCode: e.target.value })}
                                                className="h-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-purple-500/50 transition-all font-bold tracking-widest uppercase text-xs px-6"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-1">Ledger Number</Label>
                                            <div className="relative group">
                                                <Input
                                                    value={formData.accountNumber}
                                                    onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
                                                    className="h-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-purple-500/50 transition-all font-bold tracking-widest uppercase text-xs px-6"
                                                />
                                                <CreditCard className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-white/10 group-focus-within:text-purple-500 transition-colors" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* COD Notice */}
                        <div className="glass-card p-8 rounded-[40px] border-white/5 bg-emerald-500/[0.02] flex flex-col md:flex-row items-center gap-8 border border-emerald-500/10">
                            <div className="w-16 h-16 rounded-[24px] bg-emerald-500/10 flex items-center justify-center text-emerald-500 border border-emerald-500/20">
                                <Banknote className="w-8 h-8" />
                            </div>
                            <div className="flex-1 text-center md:text-left">
                                <p className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.4em] mb-1">Standard Option</p>
                                <h3 className="text-xl font-black text-white italic uppercase tracking-tight">Liquid Settlement (COD)</h3>
                                <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest mt-2">Enabled by default as a fallback deployment protocol for all units.</p>
                            </div>
                        </div>

                        <div className="flex justify-end pt-4">
                            <Button
                                type="submit"
                                disabled={saving}
                                className="h-16 px-12 bg-emerald-600 hover:bg-emerald-500 text-white rounded-[24px] text-[10px] font-black uppercase tracking-[0.3em] shadow-2xl shadow-emerald-600/20 group"
                            >
                                {saving ? (
                                    <>
                                        <Loader2 className="w-5 h-5 mr-3 animate-spin" /> Synchronizing...
                                    </>
                                ) : (
                                    <>
                                        <ShieldCheck className="w-5 h-5 mr-3 group-hover:scale-110 transition-transform" /> Commit Financial Protocols
                                    </>
                                )}
                            </Button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    )
}
