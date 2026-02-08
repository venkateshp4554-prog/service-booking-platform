'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Header } from '@/components/header'
import { Button } from '@/components/ui/button'
import {
    Trash,
    Edit,
    Loader2,
    Plus,
    Package,
    UtensilsCrossed,
    LayoutGrid,
    Sparkles,
    Search,
    ChevronRight,
    Eye,
    EyeOff
} from 'lucide-react'
import { api } from '@/lib/api'
import { CATERER_MENU_ITEMS } from '@/lib/caterer-menu'
import { toast } from 'sonner'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

export default function CatererItemsPage() {
    const [items, setItems] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const router = useRouter()

    const fetchData = async () => {
        try {
            const data = await api.items.getAll()
            setItems(data)
        } catch (error) {
            toast.error('Failed to load item catalog')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    const toggleItemStatus = async (item: any) => {
        try {
            const newStatus = !item.isActive
            await api.items.update(item.id, { ...item, isActive: newStatus })
            setItems(items.map(i => i.id === item.id ? { ...i, isActive: newStatus } : i))
            toast.success(`${item.name} status updated: ${newStatus ? 'ACTIVE' : 'INACTIVE'}`)
        } catch (error) {
            toast.error('Protocol failed: Registry update rejected')
        }
    }

    return (
        <div className="flex flex-col min-h-screen relative overflow-x-hidden">
            <Header items={CATERER_MENU_ITEMS} baseHref="/caterer/dashboard" />

            {/* Background Image with Overlay */}
            <div
                className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&q=80')`,
                }}
            >
                <div className="absolute inset-0 bg-black/90 backdrop-blur-[2px]" />
            </div>

            <main className="relative z-10 flex-1 pt-24 pb-12 px-4 md:px-8">
                <div className="max-w-7xl mx-auto">
                    {/* Header Section */}
                    <div className="mb-12 animate-in fade-in slide-in-from-left-8 duration-700">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-1 bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-400">Inventory Control</span>
                                </div>
                                <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter italic uppercase leading-none">
                                    Culinary <span className="text-emerald-500">Assets</span>
                                </h1>
                                <p className="text-white/40 text-sm max-w-xl font-medium leading-relaxed">
                                    Calibrate your digital storefront. Manage visibility parameters and synchronize your menu modules with real-time demand.
                                </p>
                            </div>

                            <div className="flex items-center gap-4">
                                <Button
                                    onClick={() => router.push('/caterer/items/add')}
                                    className="h-14 px-8 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-emerald-600/20 group"
                                >
                                    <Plus className="w-4 h-4 mr-3 group-hover:rotate-90 transition-transform duration-500" /> Initialize New Asset
                                </Button>
                            </div>
                        </div>
                    </div>

                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-40 gap-6">
                            <div className="relative">
                                <div className="w-20 h-20 rounded-3xl border-2 border-emerald-500/20 animate-spin" />
                                <Loader2 className="absolute inset-0 m-auto h-8 w-8 animate-spin text-emerald-500" />
                                <div className="absolute inset-0 blur-2xl bg-emerald-500/20 rounded-full animate-pulse" />
                            </div>
                            <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] animate-pulse">Synchronizing Registry</p>
                        </div>
                    ) : items.length === 0 ? (
                        <div className="glass-card p-32 rounded-[50px] border-white/5 bg-white/[0.01] text-center animate-in fade-in slide-in-from-bottom-8 duration-700">
                            <Package className="w-20 h-20 mx-auto text-white/10 mb-8" />
                            <p className="text-white/30 text-sm font-black uppercase tracking-[0.3em] italic mb-8">No culinary assets detected in current sector.</p>
                            <Button
                                variant="ghost"
                                onClick={() => router.push('/caterer/items/add')}
                                className="h-14 px-10 bg-white/5 hover:bg-white/10 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest border border-white/10"
                            >
                                Launch Creation Protocol
                            </Button>
                        </div>
                    ) : (
                        <div className="grid gap-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                            {items.map((item, index) => (
                                <div
                                    key={item.id}
                                    className={cn(
                                        "glass-card rounded-[40px] border-white/10 overflow-hidden group transition-all duration-500",
                                        !item.isActive ? "opacity-50 grayscale-[0.5] hover:opacity-80" : "hover:border-emerald-500/40 hover:bg-white/[0.04]"
                                    )}
                                    style={{ animationDelay: `${index * 50}ms` }}
                                >
                                    <div className="p-6 md:p-8 flex flex-col md:flex-row items-center gap-8">
                                        <div className="relative w-32 h-32 md:w-40 md:h-40 flex-shrink-0 group-hover:scale-105 transition-transform duration-500">
                                            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-transparent rounded-[32px] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                                            <div className="relative h-full w-full rounded-[32px] overflow-hidden border border-white/10 bg-white/5 shadow-2xl">
                                                {item.imageUrl ? (
                                                    <img src={item.imageUrl} className="w-full h-full object-cover" />
                                                ) : (
                                                    <div className="flex items-center justify-center h-full">
                                                        <UtensilsCrossed className="w-8 h-8 text-white/10" />
                                                    </div>
                                                )}
                                            </div>
                                            <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-2xl bg-black border border-white/10 flex items-center justify-center shadow-2xl">
                                                <div className={cn(
                                                    "w-2.5 h-2.5 rounded-full animate-pulse",
                                                    item.isActive ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" : "bg-white/20"
                                                )} />
                                            </div>
                                        </div>

                                        <div className="flex-1 text-center md:text-left space-y-4">
                                            <div className="space-y-1">
                                                <div className="flex flex-wrap justify-center md:justify-start items-center gap-3 mb-2">
                                                    <Badge className={cn(
                                                        "text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full border-0",
                                                        item.dietaryType === 'veg' ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"
                                                    )}>
                                                        {item.dietaryType}
                                                    </Badge>
                                                    <Badge className="text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border-0">
                                                        {item.mealSlot}
                                                    </Badge>
                                                </div>
                                                <h3 className="text-2xl md:text-3xl font-black text-white italic uppercase tracking-tighter leading-none group-hover:text-emerald-500 transition-colors">
                                                    {item.name}
                                                </h3>
                                                <p className="text-white/40 text-[10px] font-black uppercase tracking-widest truncate max-w-md">
                                                    Asset Serial: {item.id.split('-')[0].toUpperCase()}
                                                </p>
                                            </div>

                                            <div className="flex items-center justify-center md:justify-start gap-4">
                                                <div className="px-5 py-2 rounded-2xl bg-white/5 border border-white/5 font-black text-emerald-400 italic text-xl tracking-tighter">
                                                    ₹{item.price?.toLocaleString()}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex flex-col md:items-end gap-6 w-full md:w-auto">
                                            <div className="flex items-center justify-center gap-4 bg-white/5 px-6 py-3 rounded-[24px] border border-white/10 w-full md:w-auto">
                                                <div className="text-right hidden lg:block mr-2">
                                                    <p className="text-[8px] font-black uppercase tracking-widest text-white/20">Sync Status</p>
                                                    <p className={cn(
                                                        "text-[10px] font-black uppercase tracking-widest italic",
                                                        item.isActive ? "text-emerald-400" : "text-white/20"
                                                    )}>
                                                        {item.isActive ? "Broadcasting" : "Offline Mode"}
                                                    </p>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    {item.isActive ? <Eye className="w-4 h-4 text-emerald-500" /> : <EyeOff className="w-4 h-4 text-white/20" />}
                                                    <Switch
                                                        checked={item.isActive}
                                                        onCheckedChange={() => toggleItemStatus(item)}
                                                        className="data-[state=checked]:bg-emerald-500"
                                                    />
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-3 w-full">
                                                <Button
                                                    variant="ghost"
                                                    onClick={() => router.push(`/caterer/items/edit/${item.id}`)}
                                                    className="flex-1 h-12 bg-white/5 hover:bg-white/10 text-white/40 hover:text-white rounded-2xl text-[9px] font-black uppercase tracking-widest border border-white/5 group/btn"
                                                >
                                                    <Edit className="w-3.5 h-3.5 mr-2 group-hover/btn:scale-110 transition-transform" /> Modify Data
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    )
}
