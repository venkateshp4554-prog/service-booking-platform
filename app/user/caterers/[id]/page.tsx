'use client'

import { useState, useEffect, use } from 'react'
import { useRouter } from 'next/navigation'
import { Header } from '@/components/header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { USER_MENU_ITEMS } from '@/lib/user-menu'
import { api } from '@/lib/api'
import { toast } from 'sonner'
import { Loader2, Clock, Users, ArrowLeft, UtensilsCrossed, Package, PlusCircle, CheckCircle2, Star } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog'

export default function CatererStorefrontPage({ params }: { params: Promise<{ id: string }> }) {
    const { id: catererId } = use(params)
    const router = useRouter()
    const [loading, setLoading] = useState(true)
    const [catalog, setCatalog] = useState<{ caterer: any, items: any[], combos: any[] } | null>(null)
    const [selectedItems, setSelectedItems] = useState<string[]>([])
    const [selectedCombos, setSelectedCombos] = useState<string[]>([])

    // Filters
    const [dietaryFilter, setDietaryFilter] = useState<'all' | 'veg' | 'non-veg'>('all')
    const [mealSlotFilter, setMealSlotFilter] = useState<'all' | 'tiffin' | 'lunch' | 'dinner'>('all')
    const [displayType, setDisplayType] = useState<'all' | 'combos' | 'items'>('all')

    // Booking Form State
    const [showBooking, setShowBooking] = useState(false)
    const [submitting, setSubmitting] = useState(false)
    const [bookingDetails, setBookingDetails] = useState({
        plates: 1,
        orderTime: '12:00',
        date: new Date().toISOString().split('T')[0]
    })

    useEffect(() => {
        const fetchCatalog = async () => {
            try {
                const data = await api.caterers.getCatalog(catererId)
                setCatalog(data)
            } catch (error) {
                toast.error('Failed to load caterer catalog')
                router.push('/user/services')
            } finally {
                setLoading(false)
            }
        }
        fetchCatalog()
    }, [catererId])

    const filteredItems = catalog?.items.filter(item => {
        const matchesDietary = dietaryFilter === 'all' || item.type === dietaryFilter
        return matchesDietary
    }) || []

    const filteredCombos = catalog?.combos.filter(combo => {
        const matchesDietary = dietaryFilter === 'all' || combo.dietaryType === dietaryFilter
        const matchesMealSlot = mealSlotFilter === 'all' || combo.mealSlot === mealSlotFilter
        return matchesDietary && matchesMealSlot
    }) || []

    const calculateTotal = () => {
        if (!catalog) return 0
        let total = 0
        selectedItems.forEach(id => {
            const item = catalog.items.find(i => i.id === id)
            if (item) total += (parseFloat(item.price as any) * bookingDetails.plates)
        })
        selectedCombos.forEach(id => {
            const combo = catalog.combos.find(c => c.id === id)
            if (combo) total += parseFloat(combo.price as any)
        })
        return total
    }

    const handlePlaceOrder = async () => {
        if (selectedItems.length === 0 && selectedCombos.length === 0) {
            return toast.error('Please select at least one item or combo')
        }
        setShowBooking(true)
    }

    const confirmOrder = async () => {
        setSubmitting(true)
        try {
            // Note: Our current booking system might need adjustments for multi-item bookings
            // For now, we'll create a single booking entry with the total amount and list selected IDs
            await api.bookings.create({
                catererId: catererId,
                serviceId: catererId, // Using catererId as a placeholder or we might need a dummy service
                amount: calculateTotal(),
                date: bookingDetails.date,
                plates: bookingDetails.plates,
                orderTime: bookingDetails.orderTime,
                // These fields might need backend support if we want to track specific items in Booking model
                // For now we'll just send the total and IDs
                itemIds: selectedItems,
                comboIds: selectedCombos
            })
            toast.success('Order placed successfully!', {
                description: 'The caterer will review your request shortly.'
            })
            router.push('/user/dashboard')
        } catch (error: any) {
            toast.error(`Order failed: ${error.message}`)
        } finally {
            setSubmitting(false)
        }
    }

    if (loading) {
        return (
            <div className="flex flex-col min-h-screen">
                <Header items={USER_MENU_ITEMS} baseHref="/user/dashboard" />
                <div className="flex-1 flex items-center justify-center">
                    <Loader2 className="w-10 h-10 animate-spin text-primary" />
                </div>
            </div>
        )
    }

    return (
        <div className="flex flex-col min-h-screen relative overflow-x-hidden">
            <Header items={USER_MENU_ITEMS} baseHref="/user/dashboard" />

            {/* Background Image with Overlay */}
            <div
                className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80')`,
                }}
            >
                <div className="absolute inset-0 bg-black/85 backdrop-blur-[1px]" />
            </div>

            <main className="relative z-10 flex-1 pt-24 pb-12 px-4 md:px-8">
                <div className="max-w-7xl mx-auto space-y-10">
                    <div className="animate-in fade-in slide-in-from-left-8 duration-700">
                        <Button
                            variant="ghost"
                            onClick={() => router.back()}
                            className="mb-8 text-white/40 hover:text-white hover:bg-white/5 rounded-xl text-[10px] font-black uppercase tracking-widest"
                        >
                            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Gallery
                        </Button>

                        <div className="glass-card p-10 rounded-[40px] border-white/10 relative overflow-hidden group">
                            <div className="absolute -right-20 -top-20 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px] group-hover:bg-blue-500/20 transition-all duration-1000" />

                            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
                                <div>
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-10 h-1 bg-blue-500 rounded-full" />
                                        <span className="text-[11px] font-black uppercase tracking-[0.3em] text-blue-400">Merchant Profile</span>
                                    </div>
                                    <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter italic uppercase leading-none mb-6">
                                        {catalog?.caterer?.fullName}
                                    </h1>
                                    <div className="flex items-center gap-5 text-white/40">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-lg">📍</div>
                                            <span className="text-[12px] font-bold uppercase tracking-wider">{catalog?.caterer?.address || 'Global Availability'}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col items-end gap-3">
                                    <div className="bg-blue-500/10 border border-blue-500/20 px-6 py-2.5 rounded-2xl">
                                        <span className="text-[11px] font-black text-blue-400 uppercase tracking-widest">Active Storefront</span>
                                    </div>
                                    <p className="text-white/20 text-[10px] font-bold uppercase tracking-widest">EST. 2024 • PREMIUM PARTNER</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid lg:grid-cols-[1fr_380px] gap-10">
                        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                            {/* Modern Filter Sidebar/Bar */}
                            <div className="glass-card p-6 rounded-[32px] border-white/5 flex flex-wrap gap-10 items-center justify-between">
                                <div className="space-y-3">
                                    <Label className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] ml-1">Dietary Logic</Label>
                                    <div className="flex bg-black/40 p-1.5 rounded-2xl border border-white/5">
                                        {['all', 'veg', 'non-veg'].map((type) => (
                                            <button
                                                key={type}
                                                onClick={() => setDietaryFilter(type as any)}
                                                className={cn(
                                                    "px-8 py-3 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all",
                                                    dietaryFilter === type
                                                        ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                                                        : "text-white/40 hover:text-white/60"
                                                )}
                                            >
                                                {type}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <Label className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] ml-1">Daily Cycle</Label>
                                    <div className="flex bg-black/40 p-1.5 rounded-2xl border border-white/5">
                                        {['all', 'tiffin', 'lunch', 'dinner'].map((slot) => (
                                            <button
                                                key={slot}
                                                onClick={() => setMealSlotFilter(slot as any)}
                                                className={cn(
                                                    "px-8 py-3 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all",
                                                    mealSlotFilter === slot
                                                        ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                                                        : "text-white/40 hover:text-white/60"
                                                )}
                                            >
                                                {slot === 'tiffin' ? 'Tiffins' : slot}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Combos Section */}
                            {(displayType === 'all' || displayType === 'combos') && filteredCombos.length > 0 && (
                                <section>
                                    <div className="flex items-center gap-4 mb-8">
                                        <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 border border-emerald-500/20">
                                            <Package className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h2 className="text-3xl font-black text-white italic uppercase tracking-tight">Curation <span className="text-emerald-500">Combos</span></h2>
                                            <p className="text-white/20 text-[11px] font-bold uppercase tracking-[0.2em] mt-1">Crafted sequences for your events</p>
                                        </div>
                                    </div>

                                    <div className="grid gap-6">
                                        {filteredCombos.map((combo) => (
                                            <div
                                                key={combo.id}
                                                className={cn(
                                                    "glass-card p-8 rounded-[32px] cursor-pointer transition-all duration-500 relative overflow-hidden group",
                                                    selectedCombos.includes(combo.id)
                                                        ? "border-emerald-500/30 bg-emerald-500/[0.03]"
                                                        : "hover:border-white/20"
                                                )}
                                                onClick={() => {
                                                    setSelectedCombos(prev => prev.includes(combo.id) ? prev.filter(c => c !== combo.id) : [...prev, combo.id])
                                                }}
                                            >
                                                <div className="relative z-10 flex flex-col md:flex-row justify-between gap-8">
                                                    <div className="space-y-6 flex-1">
                                                        <div className="flex items-center gap-3">
                                                            <h3 className="text-3xl font-black text-white italic uppercase tracking-tight group-hover:text-emerald-500 transition-colors">
                                                                {combo.name}
                                                            </h3>
                                                            <div className="flex gap-2">
                                                                <span className={cn(
                                                                    "px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest border",
                                                                    combo.dietaryType === 'veg' ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : "bg-red-500/10 text-red-500 border-red-500/20"
                                                                )}>
                                                                    {combo.dietaryType}
                                                                </span>
                                                                <span className="px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest bg-blue-500/10 text-blue-500 border border-blue-500/20">
                                                                    {combo.mealSlot}
                                                                </span>
                                                            </div>
                                                        </div>

                                                        <div className="flex flex-wrap gap-2">
                                                            {combo.items?.map((it: any) => (
                                                                <div key={it.id} className="px-4 py-2 rounded-xl bg-white/5 border border-white/5 flex items-center gap-3 group/item hover:bg-white/10 transition-colors">
                                                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/40 group-hover/item:bg-emerald-500 transition-colors" />
                                                                    <span className="text-[10px] font-bold text-white/60 uppercase tracking-widest">{it.name}</span>
                                                                </div>
                                                            ))}
                                                        </div>

                                                        <div className="flex gap-4">
                                                            {combo.waterBottles > 0 && (
                                                                <div className="flex items-center gap-2 bg-blue-500/5 px-3 py-1.5 rounded-xl border border-blue-500/10">
                                                                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                                                                    <span className="text-[9px] font-black text-blue-400 uppercase tracking-widest">{combo.waterBottles} Hydration Units</span>
                                                                </div>
                                                            )}
                                                            {combo.suppliers && (
                                                                <div className="flex items-center gap-2 bg-purple-500/5 px-3 py-1.5 rounded-xl border border-purple-500/10">
                                                                    <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                                                                    <span className="text-[9px] font-black text-purple-400 uppercase tracking-widest">{combo.suppliers} Crew Focus</span>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div className="text-right flex flex-col justify-between items-end min-w-[140px]">
                                                        <div className="space-y-1">
                                                            <p className="text-[11px] font-black text-white/20 uppercase tracking-[0.2em]">Sequence Price</p>
                                                            <p className="text-5xl font-black text-white italic">₹{combo.price.toLocaleString()}</p>
                                                        </div>
                                                        <div className={cn(
                                                            "w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500",
                                                            selectedCombos.includes(combo.id) ? "bg-emerald-500 text-white scale-110 shadow-lg shadow-emerald-500/20" : "bg-white/5 text-white/20"
                                                        )}>
                                                            {selectedCombos.includes(combo.id) ? <CheckCircle2 className="w-6 h-6" /> : <PlusCircle className="w-6 h-6" />}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            )}

                            {/* Items Section */}
                            {(displayType === 'all' || displayType === 'items') && filteredItems.length > 0 && (
                                <section>
                                    <div className="flex items-center gap-4 mb-8">
                                        <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500 border border-blue-500/20">
                                            <UtensilsCrossed className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h2 className="text-3xl font-black text-white italic uppercase tracking-tight">Individual <span className="text-blue-500">Modules</span></h2>
                                            <p className="text-white/20 text-[11px] font-bold uppercase tracking-[0.2em] mt-1">Build your own culinary architecture</p>
                                        </div>
                                    </div>

                                    <div className="grid gap-6 md:grid-cols-2">
                                        {filteredItems.map((item) => (
                                            <div
                                                key={item.id}
                                                className={cn(
                                                    "glass-card p-0 rounded-[32px] group cursor-pointer transition-all duration-500 overflow-hidden relative",
                                                    selectedItems.includes(item.id) ? "border-blue-500/30 ring-1 ring-blue-500/20" : "hover:border-white/20"
                                                )}
                                                onClick={() => {
                                                    setSelectedItems(prev => prev.includes(item.id) ? prev.filter(i => i !== item.id) : [...prev, item.id])
                                                }}
                                            >
                                                <div className="aspect-[16/10] bg-white/5 relative overflow-hidden">
                                                    {item.imageUrl ? (
                                                        <img src={item.imageUrl} alt={item.name} className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700" />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center text-white/5 font-black text-4xl italic uppercase">NO PREVIEW</div>
                                                    )}
                                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                                                    <div className="absolute top-4 right-4">
                                                        <div className={cn(
                                                            "w-10 h-10 rounded-xl flex items-center justify-center backdrop-blur-md transition-all",
                                                            selectedItems.includes(item.id) ? "bg-blue-600 text-white" : "bg-black/40 text-white/40"
                                                        )}>
                                                            {selectedItems.includes(item.id) ? <CheckCircle2 className="w-5 h-5" /> : <PlusCircle className="w-5 h-5" />}
                                                        </div>
                                                    </div>

                                                    <div className="absolute bottom-4 left-4">
                                                        <span className={cn(
                                                            "px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest border backdrop-blur-md",
                                                            item.type === 'veg' ? "bg-emerald-500/20 text-emerald-500 border-emerald-500/20" : "bg-red-500/20 text-red-500 border-red-500/20"
                                                        )}>
                                                            {item.type}
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="p-6">
                                                    <div className="flex justify-between items-start gap-4">
                                                        <h3 className="text-2xl font-black text-white italic uppercase tracking-tight group-hover:text-blue-500 transition-colors">{item.name}</h3>
                                                        <div className="text-right">
                                                            <p className="text-[11px] font-black text-white/20 uppercase tracking-widest">PER UNIT</p>
                                                            <p className="text-2xl font-black text-white italic leading-none pt-1">₹{item.price}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            )}
                        </div>

                        {/* Order Sidebar Redesign */}
                        <div className="sticky top-28 h-fit animate-in fade-in slide-in-from-right-8 duration-1000">
                            <div className="glass-card p-8 rounded-[40px] border-blue-500/20 overflow-hidden relative group">
                                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50" />

                                <div className="mb-8">
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="w-8 h-1 bg-blue-500 rounded-full" />
                                        <span className="text-[11px] font-black uppercase tracking-[0.2em] text-blue-400">Selected Logistics</span>
                                    </div>
                                    <h2 className="text-3xl font-black text-white italic uppercase tracking-tight">Your <span className="text-blue-500">Cart</span></h2>
                                </div>

                                <div className="space-y-6 mb-8">
                                    {(selectedItems.length + selectedCombos.length) === 0 ? (
                                        <div className="py-12 text-center space-y-4">
                                            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto">
                                                <Package className="w-6 h-6 text-white/10" />
                                            </div>
                                            <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">Queue is currently idle</p>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="space-y-3 max-h-[300px] overflow-auto pr-2 custom-scrollbar">
                                                {selectedCombos.map(id => {
                                                    const combo = catalog?.combos.find(c => c.id === id)
                                                    return (
                                                        <div key={id} className="flex justify-between items-start gap-4 group/row">
                                                            <span className="text-[10px] font-bold text-white/60 uppercase tracking-widest leading-relaxed flex items-center">
                                                                <div className="w-1 h-1 rounded-full bg-emerald-500 mr-2" /> {combo?.name}
                                                            </span>
                                                            <span className="text-[11px] font-black text-white italic">₹{combo?.price}</span>
                                                        </div>
                                                    )
                                                })}
                                                {selectedItems.map(id => {
                                                    const item = catalog?.items.find(i => i.id === id)
                                                    return (
                                                        <div key={id} className="flex justify-between items-start gap-4 group/row">
                                                            <span className="text-[10px] font-bold text-white/60 uppercase tracking-widest leading-relaxed flex items-center">
                                                                <div className="w-1 h-1 rounded-full bg-blue-500 mr-2" /> {item?.name} <span className="text-white/20 ml-1">x{bookingDetails.plates}</span>
                                                            </span>
                                                            <span className="text-[11px] font-black text-white italic">₹{(parseFloat(item?.price as any) * bookingDetails.plates).toFixed(0)}</span>
                                                        </div>
                                                    )
                                                })}
                                            </div>

                                            <div className="h-px bg-white/5" />

                                            <div className="flex justify-between items-end">
                                                <div>
                                                    <p className="text-[11px] font-black text-white/20 uppercase tracking-widest">TOTAL VALUE</p>
                                                    <p className="text-4xl font-black text-white italic leading-none pt-3">₹{calculateTotal().toLocaleString()}</p>
                                                </div>
                                                <button
                                                    onClick={() => { setSelectedItems([]); setSelectedCombos([]); }}
                                                    className="text-[9px] font-black text-white/20 hover:text-red-400 uppercase tracking-widest transition-colors mb-1"
                                                >
                                                    Flush Queue
                                                </button>
                                            </div>
                                        </>
                                    )}
                                </div>

                                <Button
                                    className="w-full h-14 bg-blue-600 hover:bg-blue-500 text-white rounded-[20px] text-[11px] font-black uppercase tracking-[0.2em] shadow-lg shadow-blue-600/20 transition-all disabled:opacity-50"
                                    disabled={(selectedItems.length + selectedCombos.length) === 0}
                                    onClick={handlePlaceOrder}
                                >
                                    Proceed to Activation
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Booking Modal Redesign */}
            <Dialog open={showBooking} onOpenChange={setShowBooking}>
                <DialogContent className="glass-card border-white/10 p-0 overflow-hidden rounded-[40px] max-w-lg">
                    <div className="p-8">
                        <DialogHeader className="mb-8">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 bg-blue-600/20 rounded-xl flex items-center justify-center">
                                    <Clock className="text-blue-500 w-5 h-5" />
                                </div>
                                <DialogTitle className="text-2xl font-black text-white italic uppercase tracking-tight leading-none pt-1">
                                    Final <span className="text-blue-500">Initialization</span>
                                </DialogTitle>
                            </div>
                            <DialogDescription className="text-white/40 text-[11px] font-bold uppercase tracking-widest leading-relaxed">
                                You are confirming a logistics request for <span className="text-white/80">{catalog?.caterer?.fullName}</span>. Please verify delivery parameters.
                            </DialogDescription>
                        </DialogHeader>

                        <div className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="date" className="text-[10px] font-black text-white uppercase tracking-widest ml-1">Event Date</Label>
                                <Input
                                    id="date"
                                    type="date"
                                    className="glass-input h-14 rounded-2xl border-white/5 text-white px-5"
                                    value={bookingDetails.date}
                                    onChange={(e) => setBookingDetails({ ...bookingDetails, date: e.target.value })}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="plates" className="text-[10px] font-black text-white uppercase tracking-widest ml-1">Volume (Plates)</Label>
                                    <div className="relative">
                                        <Users className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/20" />
                                        <Input
                                            id="plates"
                                            type="number"
                                            min="1"
                                            className="glass-input h-14 pl-12 rounded-2xl border-white/5 text-white"
                                            value={bookingDetails.plates}
                                            onChange={(e) => setBookingDetails({ ...bookingDetails, plates: Math.max(1, parseInt(e.target.value)) })}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="time" className="text-[10px] font-black text-white uppercase tracking-widest ml-1">Arrival Time</Label>
                                    <div className="relative">
                                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/20" />
                                        <Input
                                            id="time"
                                            type="time"
                                            className="glass-input h-14 pl-12 rounded-2xl border-white/5 text-white"
                                            value={bookingDetails.orderTime}
                                            onChange={(e) => setBookingDetails({ ...bookingDetails, orderTime: e.target.value })}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="glass-card p-6 rounded-[24px] border-blue-500/10 bg-blue-500/[0.03]">
                                <div className="flex items-center justify-between">
                                    <span className="text-[11px] font-black text-white/40 uppercase tracking-widest">Contract Value</span>
                                    <span className="text-2xl font-black text-white italic">₹{calculateTotal().toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-white/5 border-t border-white/5 flex gap-3">
                        <Button
                            variant="ghost"
                            onClick={() => setShowBooking(false)}
                            className="flex-1 h-14 rounded-2xl text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white hover:bg-white/5"
                        >
                            Review
                        </Button>
                        <Button
                            onClick={confirmOrder}
                            disabled={submitting}
                            className="flex-[2] h-14 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-blue-600/20"
                        >
                            {submitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Confirm Activation'}
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}
