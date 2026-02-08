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
import { USER_MENU_ITEMS } from '@/lib/user-menu'
import { toast } from 'sonner'
import { Loader2, MessageSquarePlus, LifeBuoy, Send, ShieldAlert } from 'lucide-react'

export default function UserRaiseQueryPage() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        type: '',
        subject: '',
        query: ''
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setTimeout(() => {
            toast.success("Query submitted successfully! We'll contact you shortly.")
            setLoading(false)
            setFormData({ type: '', subject: '', query: '' })
        }, 1500)
    }

    return (
        <div className="flex flex-col min-h-screen relative overflow-x-hidden">
            <Header items={USER_MENU_ITEMS} baseHref="/user/dashboard" />

            {/* Background Image with Overlay */}
            <div
                className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80')`,
                }}
            >
                <div className="absolute inset-0 bg-black/90 backdrop-blur-[2px]" />
            </div>

            <main className="relative z-10 flex-1 pt-24 pb-12 px-4 md:px-8 flex items-center justify-center">
                <div className="w-full max-w-2xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
                    <div className="mb-10 text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-amber-600/20 border border-amber-500/30 mb-6">
                            <LifeBuoy className="w-8 h-8 text-amber-400" />
                        </div>
                        <h1 className="text-4xl font-black text-white tracking-tighter italic uppercase mb-3">
                            Query <span className="text-amber-500">Transmission</span>
                        </h1>
                        <p className="text-white/70 text-[11px] font-bold uppercase tracking-widest">
                            Log a high-priority ticket for administrative review.
                        </p>
                    </div>

                    <div className="glass-card p-8 md:p-12 rounded-[40px] border-white/10 shadow-2xl">
                        <form onSubmit={handleSubmit} className="space-y-8">
                            <div className="space-y-3">
                                <Label className="text-[10px] font-black text-white/70 uppercase tracking-[0.2em] ml-1">Incident Classification</Label>
                                <Select onValueChange={(v) => setFormData({ ...formData, type: v })}>
                                    <SelectTrigger className="h-14 bg-white/5 border-white/10 text-white rounded-2xl focus:ring-amber-500/50 transition-all font-bold tracking-widest uppercase text-xs">
                                        <SelectValue placeholder="SELECT CATEGORY..." />
                                    </SelectTrigger>
                                    <SelectContent className="bg-zinc-900 border-white/10 text-white">
                                        <SelectItem value="booking" className="focus:bg-white/10 focus:text-white uppercase text-[10px] font-bold tracking-widest">Booking Inconsistency</SelectItem>
                                        <SelectItem value="payment" className="focus:bg-white/10 focus:text-white uppercase text-[10px] font-bold tracking-widest">Fiscal Discrepancy</SelectItem>
                                        <SelectItem value="technical" className="focus:bg-white/10 focus:text-white uppercase text-[10px] font-bold tracking-widest">Technical Glitch</SelectItem>
                                        <SelectItem value="other" className="focus:bg-white/10 focus:text-white uppercase text-[10px] font-bold tracking-widest">General Inquiry</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-3">
                                <Label className="text-[10px] font-black text-white/70 uppercase tracking-[0.2em] ml-1">Transmission Subject</Label>
                                <Input
                                    placeholder="BRIEF SUMMARY..."
                                    required
                                    value={formData.subject}
                                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                    className="h-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-amber-500/50 transition-all font-bold tracking-widest uppercase text-xs px-6"
                                />
                            </div>

                            <div className="space-y-3">
                                <Label className="text-[10px] font-black text-white/70 uppercase tracking-[0.2em] ml-1">Detailed Logs</Label>
                                <Textarea
                                    placeholder="PROVIDE COMPREHENSIVE DATA..."
                                    className="min-h-[150px] bg-white/5 border-white/10 text-white rounded-2xl focus:border-amber-500/50 transition-all font-bold tracking-wider uppercase text-xs p-6 resize-none"
                                    value={formData.query}
                                    onChange={(e) => setFormData({ ...formData, query: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="p-6 rounded-2xl bg-amber-500/5 border border-amber-500/10 flex gap-4">
                                <ShieldAlert className="w-5 h-5 text-amber-500 shrink-0" />
                                <p className="text-[10px] font-bold text-white/60 uppercase tracking-wide leading-relaxed">
                                    Your transmission will be logged in the public ledger for oversight. Typical latency is 2 orbital hours.
                                </p>
                            </div>

                            <Button
                                type="submit"
                                className="w-full h-20 rounded-[28px] bg-amber-600 hover:bg-amber-500 text-white text-[12px] font-black uppercase tracking-[0.4em] shadow-2xl shadow-amber-500/20 group"
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="mr-4 h-6 w-6 animate-spin" /> DISPATCHING...
                                    </>
                                ) : (
                                    <>
                                        <Send className="mr-4 h-6 w-6 group-hover:scale-110 transition-transform" /> Submit Transmission
                                    </>
                                )}
                            </Button>
                        </form>
                    </div>

                    <div className="mt-8 text-center">
                        <p className="text-[9px] font-black text-white/30 uppercase tracking-[0.4em]">CaterX Support Matrix</p>
                    </div>
                </div>
            </main>
        </div>
    )
}
