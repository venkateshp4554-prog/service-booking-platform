'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/contexts/auth-context'
import type { Booking } from '@/lib/types'
import { Clock, Check, X, Download, Loader2, CreditCard, Smartphone, Banknote, ExternalLink, Camera, Upload, Image as ImageIcon } from 'lucide-react'
import { api } from '@/lib/api'
import { toast } from 'sonner'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"

interface UserBookingsListProps {
    type: 'active' | 'history'
}

export default function UserBookingsList({ type }: UserBookingsListProps) {
    const { user } = useAuth()
    const [bookings, setBookings] = useState<Booking[]>([])

    const [loading, setLoading] = useState(true)
    const [paidBookings, setPaidBookings] = useState<Set<string>>(new Set())
    const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false)
    const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null)
    const [selectedMethod, setSelectedMethod] = useState<'upi' | 'bank' | 'cod'>('upi')
    const [catererDetails, setCatererDetails] = useState<any>(null)
    const [isPaying, setIsPaying] = useState(false)
    const [screenshot, setScreenshot] = useState<string | null>(null)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [bookingsData, paymentsData] = await Promise.all([
                    api.bookings.getAll(),
                    api.payments.getAll()
                ])

                const filteredBookings = bookingsData.filter((b: Booking) => {
                    if (type === 'active') return b.status === 'pending'
                    return b.status === 'approved' || b.status === 'rejected'
                })
                filteredBookings.sort((a: Booking, b: Booking) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                setBookings(filteredBookings)

                // Track which bookings are already paid
                const paidIds = new Set<string>(paymentsData.map((p: any) => p.bookingId))
                setPaidBookings(paidIds)
            } catch (error) {
                console.error('Failed to fetch user data:', error)
            } finally {
                setLoading(false)
            }
        }
        if (user) fetchData()
    }, [user, type])

    const handlePayNow = (booking: Booking) => {
        setSelectedBooking(booking)
        setIsPaymentDialogOpen(true)
        // Fetch caterer details for payment info
        api.caterers.getAll().then(caterers => {
            const caterer = caterers.find((c: any) => c.id === booking.catererId)
            setCatererDetails(caterer)
        })
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            const reader = new FileReader()
            reader.onloadend = () => {
                setScreenshot(reader.result as string)
            }
            reader.readAsDataURL(file)
        }
    }

    const handleConfirmPayment = async () => {
        if (!selectedBooking) return

        if ((selectedMethod === 'upi' || selectedMethod === 'bank') && !screenshot) {
            toast.error('Please upload a payment screenshot')
            return
        }

        setIsPaying(true)
        try {
            await api.payments.create({
                bookingId: selectedBooking.id,
                amount: selectedBooking.amount,
                catererId: selectedBooking.catererId,
                paymentMethod: selectedMethod,
                paymentScreenshot: screenshot
            })

            // Update booking with payment method and screenshot
            await api.bookings.updateStatus(selectedBooking.id, selectedBooking.status, {
                paymentMethod: selectedMethod,
                paymentStatus: 'received',
                paymentScreenshot: screenshot
            })

            setPaidBookings(prev => new Set([...prev, selectedBooking.id]))
            toast.success(`Payment via ${selectedMethod.toUpperCase()} submitted!`)
            setIsPaymentDialogOpen(false)
            setScreenshot(null)
        } catch (error) {
            toast.error('Payment failed. Please try again.')
        } finally {
            setIsPaying(false)
        }
    }

    const handleCancelBooking = (bookingId: string) => {
        if (confirm('Are you sure you want to cancel this booking request?')) {
            const storedBookings = JSON.parse(localStorage.getItem('servicex-bookings') || '[]')
            const updatedBookings = storedBookings.map((b: Booking) =>
                b.id === bookingId ? { ...b, status: 'rejected' } : b
            )
            localStorage.setItem('servicex-bookings', JSON.stringify(updatedBookings))

            if (type === 'active') {
                setBookings(bookings.filter(b => b.id !== bookingId))
            }
        }
    }

    const handleDownloadInvoice = (booking: Booking) => {
        const invoiceContent = `
            ========================================
                      SERVICE BOOKING INVOICE
            ========================================
            Booking ID: ${booking.id}
            Date: ${new Date(booking.createdAt).toLocaleDateString()}
            
            CUSTOMER DETAILS:
            Name: ${user?.fullName || 'User'}
            
            SERVICE DETAILS:
            Service: ${booking.serviceName}
            Event Date: ${new Date(booking.date).toLocaleDateString()}
            Event Time: ${booking.orderTime || 'N/A'}
            Number of Plates: ${booking.plates || 1}
            
            BILLING SUMMARY:
            Total Amount: ₹${booking.amount}
            Status: ${booking.status.toUpperCase()}
            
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

        toast.success('Invoice downloaded successfully');
    }

    return (
        <div className="space-y-8">
            {loading ? (
                <div className="flex flex-col items-center justify-center py-24 gap-6">
                    <div className="relative">
                        <Loader2 className="h-16 w-16 animate-spin text-blue-500" />
                        <div className="absolute inset-0 blur-2xl bg-blue-500/20 rounded-full animate-pulse" />
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">Syncing with Grid...</p>
                </div>
            ) : bookings.length === 0 ? (
                <div className="glass-card p-24 rounded-[40px] border-white/5 bg-white/[0.01] text-center space-y-8 shadow-2xl">
                    <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto border border-white/10">
                        <Clock className="w-10 h-10 text-white/20" />
                    </div>
                    <div>
                        <h3 className="text-3xl font-black text-white italic uppercase tracking-tight">Zero <span className="text-white/40">Operational Traffic</span></h3>
                        <p className="text-white/60 text-[11px] font-bold uppercase tracking-widest mt-3">
                            {type === 'active' ? 'No active mission parameters detected.' : 'Historical archives are currently empty.'}
                        </p>
                    </div>
                </div>
            ) : (
                <div className="grid gap-6">
                    {bookings.map((booking) => (
                        <div
                            key={booking.id}
                            className="glass-card p-10 rounded-[40px] border-white/10 group relative overflow-hidden transition-all duration-500 hover:border-blue-500/30"
                        >
                            {/* Accent Glow */}
                            <div className={cn(
                                "absolute -right-20 -top-20 w-64 h-64 rounded-full blur-[100px] opacity-10 transition-all duration-1000 group-hover:opacity-20",
                                booking.status === 'approved' ? "bg-emerald-500" : booking.status === 'pending' ? "bg-amber-500" : "bg-red-500"
                            )} />

                            <div className="relative z-10">
                                <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-10">
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className={cn(
                                                "w-2.5 h-2.5 rounded-full animate-pulse",
                                                booking.status === 'approved' ? "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]" : booking.status === 'pending' ? "bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.8)]" : "bg-red-500"
                                            )} />
                                            <span className={cn(
                                                "text-[10px] font-black uppercase tracking-[0.2em]",
                                                booking.status === 'approved' ? "text-emerald-400" : booking.status === 'pending' ? "text-amber-400" : "text-red-400"
                                            )}>
                                                {booking.status === 'pending' ? 'Operational Request' : booking.status === 'approved' ? 'Mission Secured' : 'Request Terminated'}
                                            </span>
                                        </div>
                                        <h3 className="text-4xl font-black text-white italic uppercase tracking-tight group-hover:text-blue-500 transition-colors">
                                            {booking.serviceName}
                                        </h3>
                                        <p className="text-white/60 text-[11px] font-bold uppercase tracking-widest mt-1">
                                            Initiated • {new Date(booking.createdAt).toLocaleDateString()} • Ref: {booking.id.substring(0, 8)}
                                        </p>
                                    </div>

                                    <div className="text-right">
                                        <p className="text-[11px] font-black text-white/60 uppercase tracking-[0.2em] mb-1">Total Valuation</p>
                                        <p className="text-5xl font-black text-white italic leading-none">₹{booking.amount.toLocaleString()}</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-10 border-b border-white/5">
                                    <div className="space-y-1.5">
                                        <p className="text-[10px] font-black text-white/60 uppercase tracking-widest">Deployment Date</p>
                                        <p className="text-[15px] font-bold text-white uppercase tracking-wider">{new Date(booking.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
                                    </div>
                                    <div className="space-y-1.5">
                                        <p className="text-[10px] font-black text-white/60 uppercase tracking-widest">Arrival Target</p>
                                        <p className="text-[15px] font-bold text-white font-mono">{booking.orderTime || 'TBD'}</p>
                                    </div>
                                    <div className="space-y-1.5">
                                        <p className="text-[10px] font-black text-white/60 uppercase tracking-widest">Volume (Units)</p>
                                        <p className="text-[15px] font-bold text-white uppercase tracking-wider">{booking.plates || 1} Standard Plates</p>
                                    </div>
                                    <div className="space-y-1.5">
                                        <p className="text-[10px] font-black text-white/60 uppercase tracking-widest">Payment Status</p>
                                        <div className="flex items-center gap-2">
                                            {paidBookings.has(booking.id) || (booking as any).paymentStatus === 'received' ? (
                                                <span className="text-[12px] font-black text-emerald-400 uppercase tracking-widest flex items-center">
                                                    <Check className="w-3.5 h-3.5 mr-1.5" /> Settled
                                                </span>
                                            ) : (
                                                <span className="text-[12px] font-black text-amber-500 uppercase tracking-widest flex items-center">
                                                    <Clock className="w-3.5 h-3.5 mr-1.5" /> Awaiting Flux
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-8 flex flex-wrap items-center justify-between gap-4">
                                    <div className="flex items-center gap-3">
                                        {booking.status === 'pending' && type === 'active' && (
                                            <Button
                                                variant="ghost"
                                                onClick={() => handleCancelBooking(booking.id)}
                                                className="h-14 px-8 rounded-2xl text-[11px] font-black uppercase tracking-widest text-white/30 hover:text-red-400 hover:bg-red-500/5 border border-white/5 hover:border-red-500/20"
                                            >
                                                Abort Request
                                            </Button>
                                        )}
                                        {booking.status === 'approved' && (
                                            <>
                                                {!(paidBookings.has(booking.id) || (booking as any).paymentStatus === 'received') && (
                                                    <Button
                                                        onClick={() => handlePayNow(booking)}
                                                        className="h-14 px-10 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-lg shadow-blue-600/20 transition-all"
                                                    >
                                                        Secure Payment
                                                    </Button>
                                                )}
                                                <Button
                                                    variant="ghost"
                                                    onClick={() => handleDownloadInvoice(booking)}
                                                    className="h-14 px-8 rounded-2xl text-[11px] font-black uppercase tracking-widest text-white/60 hover:text-white hover:bg-white/5 border border-white/5"
                                                >
                                                    <Download className="w-5 h-5 mr-3" /> Download Manifest
                                                </Button>
                                            </>
                                        )}
                                        {booking.status === 'rejected' && (
                                            <div className="px-5 py-2.5 rounded-xl border border-red-500/20 bg-red-500/5">
                                                <span className="text-[10px] font-black text-red-500 uppercase tracking-[0.2em]">Contact Field Support</span>
                                            </div>
                                        )}
                                    </div>

                                    <Button variant="ghost" asChild className="text-[11px] font-black uppercase tracking-widest text-white/30 hover:text-blue-400 transition-colors">
                                        <Link href={`/user/bookings/${booking.id}`}>
                                            Detailed Telemetry <ExternalLink className="w-4 h-4 ml-2" />
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <Dialog open={isPaymentDialogOpen} onOpenChange={setIsPaymentDialogOpen}>
                <DialogContent className="glass-card border-white/10 p-0 overflow-hidden rounded-[40px] max-w-xl">
                    <div className="p-10">
                        <DialogHeader className="mb-8">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center">
                                    <CreditCard className="text-emerald-500 w-5 h-5" />
                                </div>
                                <DialogTitle className="text-2xl font-black text-white italic uppercase tracking-tight leading-none pt-1">
                                    Financial <span className="text-emerald-500">Settlement</span>
                                </DialogTitle>
                            </div>
                            <DialogDescription className="text-white/40 text-[11px] font-bold uppercase tracking-widest leading-relaxed">
                                Authorizing transaction of <span className="text-white/80">₹{selectedBooking?.amount.toLocaleString()}</span> to <span className="text-emerald-400">{catererDetails?.fullName}</span>. Choose your secure protocol.
                            </DialogDescription>
                        </DialogHeader>

                        <div className="space-y-4 mb-8">
                            <RadioGroup defaultValue="upi" onValueChange={(v: any) => setSelectedMethod(v)} className="grid grid-cols-1 gap-4">
                                <div className="relative group">
                                    <RadioGroupItem value="upi" id="upi" className="peer sr-only" />
                                    <Label
                                        htmlFor="upi"
                                        className="flex flex-col items-start justify-between rounded-3xl border border-white/5 bg-black/40 p-6 hover:bg-white/5 peer-data-[state=checked]:border-emerald-500/40 peer-data-[state=checked]:bg-emerald-500/[0.03] cursor-pointer transition-all duration-300"
                                    >
                                        <div className="flex items-center gap-4 w-full">
                                            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-emerald-500">
                                                <Smartphone className="w-5 h-5" />
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-[11px] font-black text-white uppercase tracking-widest">UPI Matrix</p>
                                                <p className="text-[9px] text-white/30 font-bold uppercase tracking-widest mt-0.5">Instant Digital Settlement</p>
                                            </div>
                                            <div className="w-5 h-5 rounded-full border border-white/10 flex items-center justify-center peer-data-[state=checked]:bg-emerald-500">
                                                <Check className="w-3 h-3 text-white opacity-0 peer-data-[state=checked]:opacity-100" />
                                            </div>
                                        </div>
                                        {selectedMethod === 'upi' && (
                                            <div className="mt-6 w-full p-4 bg-black/40 rounded-2xl border border-white/5 animate-in fade-in slide-in-from-top-4">
                                                <p className="text-[8px] text-white/30 uppercase font-black tracking-widest mb-2">Merchant UPI Endpoint</p>
                                                <p className="font-mono font-black text-emerald-400 text-lg uppercase tracking-wider">{catererDetails?.upiId || 'PENDING_CONFIG'}</p>
                                            </div>
                                        )}
                                    </Label>
                                </div>

                                <div className="relative group">
                                    <RadioGroupItem value="bank" id="bank" className="peer sr-only" />
                                    <Label
                                        htmlFor="bank"
                                        className="flex flex-col items-start justify-between rounded-3xl border border-white/5 bg-black/40 p-6 hover:bg-white/5 peer-data-[state=checked]:border-emerald-500/40 peer-data-[state=checked]:bg-emerald-500/[0.03] cursor-pointer transition-all duration-300"
                                    >
                                        <div className="flex items-center gap-4 w-full">
                                            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-blue-500">
                                                <CreditCard className="w-5 h-5" />
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-[11px] font-black text-white uppercase tracking-widest">Bank Protocol</p>
                                                <p className="text-[9px] text-white/30 font-bold uppercase tracking-widest mt-0.5">Standard Clearing House</p>
                                            </div>
                                        </div>
                                        {selectedMethod === 'bank' && (
                                            <div className="mt-6 w-full p-5 bg-black/40 rounded-2xl border border-white/5 animate-in fade-in slide-in-from-top-4 space-y-4">
                                                <div>
                                                    <p className="text-[8px] text-white/30 uppercase font-black tracking-widest mb-1">Financial Institution</p>
                                                    <p className="font-black text-white uppercase text-sm">{catererDetails?.bankName || 'NOT_SPECIFIED'}</p>
                                                </div>
                                                <div className="grid grid-cols-2 gap-6">
                                                    <div>
                                                        <p className="text-[8px] text-white/30 uppercase font-black tracking-widest mb-1">Account Fragment</p>
                                                        <p className="font-mono font-black text-white text-xs">{catererDetails?.accountNumber || 'X-XXXX-XXXX'}</p>
                                                    </div>
                                                    <div>
                                                        <p className="text-[8px] text-white/30 uppercase font-black tracking-widest mb-1">Routing Code</p>
                                                        <p className="font-mono font-black text-white text-xs">{catererDetails?.ifscCode || 'IFSC_PENDING'}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </Label>
                                </div>
                            </RadioGroup>

                            {selectedMethod !== 'cod' && (
                                <div className="mt-8 pt-8 border-t border-white/5 space-y-6">
                                    <div className="flex items-center justify-between">
                                        <Label className="text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2">
                                            <Camera className="w-4 h-4 text-emerald-500" /> Evidence Upload
                                        </Label>
                                        {screenshot && (
                                            <button onClick={() => setScreenshot(null)} className="text-[9px] font-black text-red-500 uppercase tracking-widest hover:text-red-400 transition-colors">
                                                Purge File
                                            </button>
                                        )}
                                    </div>

                                    {!screenshot ? (
                                        <div className="relative group">
                                            <input type="file" accept="image/*" onChange={handleFileChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
                                            <div className="border border-dashed border-white/10 rounded-3xl p-10 flex flex-col items-center justify-center gap-4 group-hover:bg-white/5 transition-all duration-300">
                                                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-white/20 group-hover:scale-110 group-hover:text-white/40 transition-all">
                                                    <Upload className="w-6 h-6" />
                                                </div>
                                                <div className="text-center">
                                                    <p className="text-[10px] font-black text-white uppercase tracking-widest">Inject Payment Proof</p>
                                                    <p className="text-[9px] text-white/20 font-bold uppercase tracking-widest mt-1">Raster Images only • Max Payload 5MB</p>
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="relative rounded-3xl overflow-hidden border border-white/10 aspect-video bg-black/40 flex items-center justify-center">
                                            <img src={screenshot} alt="Payment proof" className="max-h-full object-contain" />
                                            <div className="absolute inset-0 bg-black/60 opacity-0 hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer">
                                                <p className="text-white text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                                                    <Check className="w-4 h-4 text-emerald-500" /> Integrity Verified
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="p-4 bg-white/5 border-t border-white/5 flex gap-3">
                        <Button
                            variant="ghost"
                            onClick={() => setIsPaymentDialogOpen(false)}
                            className="flex-1 h-16 rounded-3xl text-[10px] font-black uppercase tracking-widest text-white/30 hover:text-white hover:bg-white/5"
                        >
                            Back
                        </Button>
                        <Button
                            onClick={handleConfirmPayment}
                            disabled={isPaying}
                            className="flex-[2] h-16 bg-emerald-600 hover:bg-emerald-500 text-white rounded-3xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-emerald-600/20"
                        >
                            {isPaying ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Execute Settlement'}
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}
