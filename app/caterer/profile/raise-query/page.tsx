'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Header } from '@/components/header'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from '@/components/ui/select'
import { CATERER_MENU_ITEMS } from '@/lib/caterer-menu'
import { toast } from 'sonner'
import { Loader2, ArrowLeft, Send, MessageSquare, AlertCircle, Sparkles } from 'lucide-react'

export default function CatererRaiseQueryPage() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [query, setQuery] = useState('')

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setTimeout(() => {
            toast.success("Tactical query deployed. Our support architects will respond shortly.")
            setLoading(false)
            router.push('/caterer/profile')
        }, 1500)
    }

    return (
        <div className="flex flex-col min-h-screen relative overflow-x-hidden">
            <Header items={CATERER_MENU_ITEMS} baseHref="/caterer/dashboard" />

            {/* Background Image with Overlay */}
            <div
                className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80')`,
                }}
            >
                <div className="absolute inset-0 bg-black/92 backdrop-blur-[2px]" />
            </div>

            <main className="relative z-10 flex-1 pt-24 pb-12 px-4 md:px-8">
                <div className="max-w-3xl mx-auto">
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
                                    <div className="w-6 h-1 bg-amber-500 rounded-full shadow-[0_0_8px_rgba(245,158,11,0.5)]" />
                                    <p className="text-[10px] font-black text-amber-400 uppercase tracking-[0.4em]">Communication Log</p>
                                </div>
                                <h1 className="text-4xl font-black text-white italic uppercase tracking-tighter">Raise <span className="text-amber-500">Query</span></h1>
                            </div>
                        </div>
                    </div>

                    <div className="glass-card rounded-[50px] border-white/10 overflow-hidden shadow-2xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
                        <div className="p-10 border-b border-white/5 bg-white/[0.02] flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
                                <MessageSquare className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">New Ticket Dispatch</p>
                                <h2 className="text-xl font-black text-white italic uppercase tracking-tight">Operational Support Ticket</h2>
                            </div>
                        </div>

                        <div className="p-10 bg-white/[0.01]">
                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="grid md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <Label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-1">Sector Category</Label>
                                        <Select required>
                                            <SelectTrigger className="h-14 bg-white/5 border-white/10 text-white rounded-2xl focus:ring-amber-500/20 font-bold tracking-widest uppercase text-xs">
                                                <SelectValue placeholder="SELECT SECTOR..." />
                                            </SelectTrigger>
                                            <SelectContent className="bg-zinc-900 border-white/10 text-white rounded-xl">
                                                <SelectItem value="verification" className="focus:bg-white/5 focus:text-amber-400">PROFILE VERIFICATION</SelectItem>
                                                <SelectItem value="payment" className="focus:bg-white/5 focus:text-amber-400">PAYOUT RESOLUTION</SelectItem>
                                                <SelectItem value="booking" className="focus:bg-white/5 focus:text-amber-400">DISPUTE PROTOCOL</SelectItem>
                                                <SelectItem value="other" className="focus:bg-white/5 focus:text-amber-400">OTHER VECTORS</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="space-y-2">
                                        <Label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-1">Subject Token</Label>
                                        <Input
                                            placeholder="SUMMARY OF ISSUE..."
                                            required
                                            className="h-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-amber-500/50 transition-all font-bold tracking-widest uppercase text-xs px-6"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-1">Dispatch Details</Label>
                                    <Textarea
                                        placeholder="PROVIDE RELEVANT OPERATIONAL TELEMETRY..."
                                        className="min-h-[180px] bg-white/5 border-white/10 text-white rounded-[28px] focus:border-amber-500/50 transition-all font-medium tracking-wide uppercase text-xs p-6 leading-relaxed"
                                        value={query}
                                        onChange={(e) => setQuery(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 flex gap-4 items-start">
                                    <AlertCircle className="w-5 h-5 text-amber-500/40 shrink-0 mt-0.5" />
                                    <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest leading-relaxed italic">
                                        Tickets are prioritized based on operational criticality. High-level encryption ensures secure transit to the Nexus Command.
                                    </p>
                                </div>

                                <Button
                                    type="submit"
                                    className="w-full h-20 rounded-[28px] bg-amber-600 hover:bg-amber-500 text-black text-[12px] font-black uppercase tracking-[0.4em] shadow-2xl shadow-amber-600/20 group"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 className="mr-4 h-6 w-6 animate-spin" /> DISPATCHING...
                                        </>
                                    ) : (
                                        <>
                                            <Send className="mr-4 h-6 w-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /> Deploy Ticket to Support Nexus
                                        </>
                                    )}
                                </Button>
                            </form>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
