'use client'

import { useState, useEffect, use } from 'react'
import { Header } from '@/components/header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { USER_MENU_ITEMS } from '@/lib/user-menu'
import { api } from '@/lib/api'
import type { Booking } from '@/lib/types'
import {
    Clock, Check, X, Download, ArrowLeft,
    Calendar, MapPin, Users, Info, CreditCard,
    CheckCircle2, Wallet, Banknote, Loader2
} from 'lucide-react'
import Link from 'next/link'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

export default function BookingDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params)
    const [booking, setBooking] = useState<any>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                const bookings = await api.bookings.getAll()
                const found = bookings.find((b: any) => b.id === id)

                if (found) {
                    setBooking(found)
                } else {
                    toast.error('Operational Record Not Found')
                }
            } catch (error) {
                console.error('Failed to fetch details:', error)
                toast.error('Failed to Decrypt Order Telemetry')
            } finally {
                setLoading(false)
            }
        }
        fetchDetails()
    }, [id])

    const handleDownloadInvoice = () => {
        if (!booking) return

        const invoiceContent = `
            ========================================
                      SERVICE BOOKING INVOICE
            ========================================
            Booking ID: ${booking.id}
            Date: ${new Date(booking.createdAt).toLocaleDateString()}
            
            SERVICE DETAILS:
            Service: ${booking.serviceName || booking.service?.name}
            Event Date: ${new Date(booking.date).toLocaleDateString()}
            Event Time: ${booking.orderTime || 'N/A'}
            Number of Plates: ${booking.plates || 1}
            
            BILLING SUMMARY:
            Total Amount: ₹${booking.amount}
            Status: ${booking.status.toUpperCase()}
            Payment: ${booking.paymentMethod?.toUpperCase() || 'MANUAL'} (${booking.paymentStatus?.toUpperCase() || 'PENDING'})
            
            ========================================
                 Thank you for using our service!
            ========================================
        `.trim().split('\n').map(line => line.trim()).join('\n');

        const blob = new Blob([invoiceContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `Invoice_${booking.id.substring(0, 8)}.txt`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        toast.success('Manifest Downloaded');
    }

    if (loading) return (
        <div className="flex flex-col min-h-screen relative overflow-x-hidden">
            <Header items={USER_MENU_ITEMS} baseHref="/user/dashboard" />
            <div className="absolute inset-0 bg-black z-0" />
            <div className="relative z-10 flex-1 flex items-center justify-center">
                <div className="flex flex-col items-center gap-6">
                    <div className="relative">
                        <Loader2 className="h-16 w-16 animate-spin text-blue-500" />
                        <div className="absolute inset-0 blur-2xl bg-blue-500/20 rounded-full animate-pulse" />
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 italic">Decrypting Telemetry...</p>
                </div>
            </div>
        </div>
    )

    if (!booking) return (
        <div className="flex flex-col min-h-screen relative overflow-x-hidden">
            <Header items={USER_MENU_ITEMS} baseHref="/user/dashboard" />
            <div className="absolute inset-0 bg-black z-0" />
            <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-8">
                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-8 border border-white/5">
                    <Info className="w-8 h-8 text-white/20" />
                </div>
                <h2 className="text-3xl font-black text-white italic uppercase tracking-tight mb-2">Record <span className="text-white/20">Terminated</span></h2>
                <p className="text-white/30 text-[11px] font-bold uppercase tracking-widest mb-10 text-center max-w-md">The requested orbital data is no longer available in the active grid.</p>
                <Button asChild className="h-14 px-10 bg-white/5 hover:bg-white/10 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest border border-white/5">
                    <Link href="/user/bookings/history">Return to Archives</Link>
                </Button>
            </div>
        </div>
    )

    return (
        <div className="flex flex-col min-h-screen relative overflow-x-hidden">
            <Header items={USER_MENU_ITEMS} baseHref="/user/dashboard" />

            {/* Background Image with Overlay */}
            <div
                className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80')`,
                }}
            >
                <div className="absolute inset-0 bg-black/90 backdrop-blur-[2px]" />
            </div>

            <main className="relative z-10 flex-1 pt-24 pb-12 px-4 md:px-8">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 animate-in fade-in slide-in-from-top-8 duration-700">
                        <div className="space-y-4">
                            <Button variant="ghost" asChild className="p-0 h-auto text-[10px] font-black uppercase tracking-widest text-white/30 hover:text-blue-400 transition-colors">
                                <Link href="/user/bookings/history" className="flex items-center gap-2">
                                    <ArrowLeft className="h-3 w-3" /> Back to History
                                </Link>
                            </Button>
                            <div className="space-y-2">
                                <div className="space-y-3">
                                    <div className="flex items-center gap-4">
                                        <h1 className="text-5xl md:text-7xl font-black text-white italic uppercase tracking-tight leading-none">
                                            Booking <span className="text-blue-500">Details</span>
                                        </h1>
                                        <div className={cn(
                                            "px-6 py-2 rounded-full text-[11px] font-black uppercase tracking-widest border",
                                            booking.status === 'approved' ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                                                booking.status === 'pending' ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
                                                    "bg-red-500/10 text-red-400 border-red-500/20"
                                        )}>
                                            {booking.status}
                                        </div>
                                    </div>
                                    <p className="text-white/20 text-[11px] font-bold uppercase tracking-[0.2em] font-mono">Telemetry Hash: {booking.id}</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            {booking.status === 'approved' && (
                                <Button
                                    onClick={handleDownloadInvoice}
                                    className="h-16 px-10 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-lg shadow-blue-600/20 transition-all"
                                >
                                    <Download className="w-5 h-5 mr-3" /> Export Manifest
                                </Button>
                            )}
                            <Button asChild variant="ghost" className="h-16 px-10 bg-white/5 hover:bg-white/10 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest border border-white/5">
                                <Link href="/user/profile/contact">Support Channel</Link>
                            </Button>
                        </div>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                        {/* Main Logistics Frame */}
                        <div className="lg:col-span-2 space-y-8">
                            <div className="glass-card p-10 rounded-[40px] border-white/10 relative overflow-hidden">
                                {/* Accent Glow */}
                                <div className="absolute -right-20 -top-20 w-80 h-80 bg-blue-600/10 rounded-full blur-[100px]" />

                                <div className="relative z-10">
                                    <div className="flex items-center justify-between mb-10">
                                        <div className="space-y-1.5">
                                            <p className="text-[11px] font-black text-white/20 uppercase tracking-widest">Operation Service</p>
                                            <h3 className="text-4xl font-black text-white italic uppercase tracking-tight">{booking.serviceName || booking.service?.name}</h3>
                                        </div>
                                        <div className="w-20 h-20 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 shadow-xl">
                                            <Users className="w-10 h-10 text-blue-500" />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-10">
                                        <div className="space-y-4">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-white/40">
                                                    <Calendar className="w-5 h-5" />
                                                </div>
                                                <div className="space-y-1.5">
                                                    <p className="text-[10px] font-black text-white/20 uppercase tracking-widest">Deployment Date</p>
                                                    <p className="text-base font-bold text-white uppercase tracking-wider">{new Date(booking.date).toLocaleDateString()}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-white/40 border border-white/5">
                                                    <Clock className="w-6 h-6" />
                                                </div>
                                                <div className="space-y-1.5">
                                                    <p className="text-[10px] font-black text-white/20 uppercase tracking-widest">Arrival Target</p>
                                                    <p className="text-base font-bold text-white font-mono">{booking.orderTime || 'TBD'}</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="space-y-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-white/40 border border-white/5">
                                                    <Users className="w-6 h-6" />
                                                </div>
                                                <div className="space-y-1.5">
                                                    <p className="text-[10px] font-black text-white/20 uppercase tracking-widest">Volume (Units)</p>
                                                    <p className="text-base font-bold text-white uppercase tracking-wider">{booking.plates || 1} Standard Plates</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-white/40 border border-white/5">
                                                    <MapPin className="w-6 h-6" />
                                                </div>
                                                <div className="space-y-1.5">
                                                    <p className="text-[10px] font-black text-white/20 uppercase tracking-widest">Deployment Zone</p>
                                                    <p className="text-base font-bold text-white uppercase tracking-wider">Culinary Base Hub</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="glass-card p-10 rounded-[40px] border-white/5 bg-white/[0.01]">
                                <h4 className="text-[11px] font-black text-white uppercase tracking-widest mb-6 flex items-center gap-3">
                                    <div className="w-6 h-0.5 bg-blue-500 rounded-full" /> Manifest Breakdown
                                </h4>
                                <div className="p-10 border border-white/5 rounded-3xl bg-black/20 text-center">
                                    <p className="text-white/30 text-[11px] font-bold uppercase tracking-widest italic">
                                        Payload contains {booking.itemIds?.length || 0} discrete units and {booking.comboIds?.length || 0} tactical combos.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Status & Financials */}
                        <div className="space-y-8">
                            <div className="glass-card p-8 rounded-[40px] border-emerald-500/30 bg-emerald-500/[0.02]">
                                <h4 className="text-[11px] font-black text-white uppercase tracking-widest mb-8 flex items-center gap-3">
                                    <CreditCard className="w-4 h-4 text-emerald-500" /> Financial Recap
                                </h4>

                                <div className="space-y-6">
                                    <div className="flex justify-between items-center pb-6 border-b border-white/5">
                                        <span className="text-[11px] font-black text-white/20 uppercase tracking-widest">Settlement</span>
                                        <div className={cn(
                                            "px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest",
                                            booking.paymentStatus === 'received' ? "bg-emerald-500/20 text-emerald-400" : "bg-white/5 text-white/40"
                                        )}>
                                            {booking.paymentStatus || 'Pending'}
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-center pb-6 border-b border-white/5">
                                        <span className="text-[11px] font-black text-white/20 uppercase tracking-widest">Protocol</span>
                                        <div className="flex items-center gap-3 text-white text-[12px] font-bold uppercase tracking-wider">
                                            {booking.paymentMethod === 'upi' && <Smartphone className="w-4 h-4 text-blue-400" />}
                                            {booking.paymentMethod === 'bank' && <CreditCard className="w-4 h-4 text-emerald-400" />}
                                            {booking.paymentMethod === 'cod' && <Banknote className="w-4 h-4 text-amber-400" />}
                                            {booking.paymentMethod || 'Manual'}
                                        </div>
                                    </div>
                                    <div className="pt-6 text-right">
                                        <p className="text-[11px] font-black text-white/20 uppercase tracking-widest mb-1">Final Valuation</p>
                                        <p className="text-5xl font-black text-emerald-500 italic">₹{booking.amount.toLocaleString()}</p>
                                    </div>

                                    {booking.status === 'approved' && booking.paymentStatus === 'received' && (
                                        <div className="mt-8 p-6 bg-emerald-500/10 rounded-3xl border border-emerald-500/20 flex flex-col items-center gap-4 text-center">
                                            <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.4)]">
                                                <CheckCircle2 className="w-6 h-6 text-white" />
                                            </div>
                                            <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Asset Secured & Verified</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="glass-card p-8 rounded-[40px] border-white/5">
                                <h4 className="text-[10px] font-black text-white/20 uppercase tracking-widest mb-4">Platform Intelligence</h4>
                                <p className="text-[10px] text-white/30 font-bold leading-relaxed tracking-wide">
                                    Deployment parameters are monitored in real-time. Any fluctuations in arrival targets will be transmitted via secure channels.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}

function Smartphone(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
            <path d="M12 18h.01" />
        </svg>
    )
}
