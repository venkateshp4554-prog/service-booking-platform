'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Header } from '@/components/header'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import {
    Package,
    Droplets,
    Users,
    UtensilsCrossed,
    Plus,
    Loader2,
    Sparkles,
    Search,
    ChevronRight,
    Eye,
    EyeOff,
    Layers,
    IndianRupee
} from 'lucide-react'
import { api } from '@/lib/api'
import { CATERER_MENU_ITEMS } from '@/lib/caterer-menu'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

export default function ManageCombosPage() {
    const [combos, setCombos] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const router = useRouter()

    const fetchCombos = async () => {
        try {
            const data = await api.combos.getAll()
            setCombos(data)
        } catch (error) {
            toast.error('Failed to load bundle registry')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchCombos()
    }, [])

    const toggleComboStatus = async (combo: any) => {
        try {
            const newStatus = !combo.isActive
            await api.combos.update(combo.id, { ...combo, isActive: newStatus })
            setCombos(combos.map(c => c.id === combo.id ? { ...c, isActive: newStatus } : c))
            toast.success(`${combo.name} status updated: ${newStatus ? 'ACTIVE' : 'INACTIVE'}`)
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
                    backgroundImage: `url('https://images.unsplash.com/photo-1590650153855-d9e808231d41?auto=format&fit=crop&q=80')`,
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
                                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-400">Package Protocol</span>
                                </div>
                                <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter italic uppercase leading-none">
                                    Bundle <span className="text-emerald-500">Registry</span>
                                </h1>
                                <p className="text-white/40 text-sm max-w-xl font-medium leading-relaxed">
                                    Calibrate package visibility. Toggle active statuses for your curated meal bundles and synchronize your storefront deployment.
                                </p>
                            </div>

                            <div className="flex items-center gap-4">
                                <Button
                                    onClick={() => router.push('/caterer/items/combos')}
                                    className="h-14 px-8 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-emerald-600/20 group"
                                >
                                    <Plus className="w-4 h-4 mr-3 group-hover:rotate-90 transition-transform duration-500" /> Configure Bundles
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
                            <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] animate-pulse">Reading Data Stream</p>
                        </div>
                    ) : combos.length === 0 ? (
                        <div className="glass-card p-32 rounded-[50px] border-white/5 bg-white/[0.01] text-center animate-in fade-in slide-in-from-bottom-8 duration-700">
                            <Layers className="w-20 h-20 mx-auto text-white/10 mb-8" />
                            <p className="text-white/30 text-sm font-black uppercase tracking-[0.3em] italic mb-8">No bundle architectures registered in this sector.</p>
                            <Button
                                variant="ghost"
                                onClick={() => router.push('/caterer/items/combos')}
                                className="h-14 px-10 bg-white/5 hover:bg-white/10 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest border border-white/10"
                            >
                                Launch Architect UI
                            </Button>
                        </div>
                    ) : (
                        <div className="grid gap-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                            {combos.map((combo, index) => (
                                <div
                                    key={combo.id}
                                    className={cn(
                                        "glass-card rounded-[40px] border-white/10 overflow-hidden group transition-all duration-500 relative",
                                        !combo.isActive ? "opacity-50 grayscale-[0.5] hover:opacity-80 border-white/5" : "hover:border-emerald-500/40 hover:bg-white/[0.04] shadow-2xl"
                                    )}
                                    style={{ animationDelay: `${index * 50}ms` }}
                                >
                                    <div className="p-8 md:p-10 flex flex-col lg:flex-row items-center gap-10">
                                        <div className="flex-1 min-w-0 space-y-6">
                                            <div className="space-y-3">
                                                <div className="flex items-center gap-3">
                                                    <Badge className={cn(
                                                        "text-[8px] font-black uppercase tracking-widest px-3 py-1 rounded-full border-0",
                                                        combo.dietaryType === 'veg' ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"
                                                    )}>
                                                        {combo.dietaryType}
                                                    </Badge>
                                                    <Badge className="text-[8px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border-0">
                                                        {combo.mealSlot}
                                                    </Badge>
                                                </div>
                                                <h3 className="text-3xl font-black text-white italic uppercase tracking-tighter leading-none group-hover:text-emerald-500 transition-colors">
                                                    {combo.name}
                                                </h3>
                                                <div className="flex flex-wrap gap-2 pt-2">
                                                    {combo.items?.map((item: any) => (
                                                        <div key={item.id} className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/5">
                                                            <UtensilsCrossed className="w-3 h-3 text-white/20" />
                                                            <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">{item.name}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-8">
                                                <div className="px-6 py-3 rounded-2xl bg-white/5 border border-white/5 font-black text-emerald-400 italic text-2xl tracking-tighter flex items-center gap-2">
                                                    <IndianRupee className="w-5 h-5" />
                                                    {combo.price?.toLocaleString()}
                                                </div>

                                                <div className="flex gap-4 border-l border-white/10 pl-8">
                                                    {combo.waterBottles > 0 && (
                                                        <div className="flex items-center gap-2 text-blue-400">
                                                            <Droplets className="w-4 h-4" />
                                                            <span className="text-xs font-black italic tracking-tighter">{combo.waterBottles}</span>
                                                        </div>
                                                    )}
                                                    {combo.suppliers && (
                                                        <div className="flex items-center gap-2 text-purple-400">
                                                            <Users className="w-4 h-4" />
                                                            <span className="text-[10px] font-black uppercase tracking-widest truncate max-w-[120px]">{combo.suppliers}</span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex flex-col md:flex-row lg:flex-col items-center justify-center gap-6 w-full lg:w-auto p-8 rounded-[32px] bg-white/[0.02] border border-white/5">
                                            <div className="text-center md:text-right lg:text-center w-full md:w-auto">
                                                <p className="text-[8px] font-black uppercase tracking-[0.4em] text-white/20 mb-1">Storefront Sync</p>
                                                <p className={cn(
                                                    "text-[10px] font-black uppercase tracking-widest italic leading-none",
                                                    combo.isActive ? "text-emerald-400" : "text-white/20"
                                                )}>
                                                    {combo.isActive ? "PROTOCOL: ACTIVE" : "PROTOCOL: HIDDEN"}
                                                </p>
                                            </div>

                                            <div className="flex items-center gap-6">
                                                {combo.isActive ? <Eye className="w-5 h-5 text-emerald-500" /> : <EyeOff className="w-5 h-5 text-white/20" />}
                                                <Switch
                                                    checked={combo.isActive}
                                                    onCheckedChange={() => toggleComboStatus(combo)}
                                                    className="scale-150 data-[state=checked]:bg-emerald-500 shadow-2xl"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="mt-20 glass-card p-12 rounded-[60px] border-white/5 bg-white/[0.01] flex flex-col md:flex-row items-center justify-between gap-10">
                        <div className="space-y-3">
                            <h4 className="text-xl font-black text-white italic uppercase tracking-tight">System Integrity Notice</h4>
                            <p className="text-[10px] text-white/20 font-bold uppercase tracking-widest max-w-xl leading-relaxed">
                                Toggling visibility propagates across the entire customer discovery network within 50ms. Use offline mode carefully during bundle maintenance.
                            </p>
                        </div>
                        <Button
                            variant="ghost"
                            onClick={() => router.push('/caterer/items/combos')}
                            className="h-16 px-10 bg-white/5 hover:bg-white/10 text-white/40 hover:text-white rounded-[24px] text-[10px] font-black uppercase tracking-widest border border-white/10 group"
                        >
                            Access Bundle Architect <ChevronRight className="w-4 h-4 ml-3 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </div>
                </div>
            </main>
        </div>
    )
}
