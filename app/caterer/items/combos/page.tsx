'use client'

import * as React from 'react'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Header } from '@/components/header'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
    PlusCircle,
    Trash,
    Edit,
    Loader2,
    Package,
    UtensilsCrossed,
    LayoutGrid,
    X,
    Upload,
    Droplets,
    Users,
    ChevronRight,
    Search,
    Sparkles,
    Zap,
    ShieldCheck,
    IndianRupee,
    Layers
} from 'lucide-react'
import { api } from '@/lib/api'
import { CATERER_MENU_ITEMS } from '@/lib/caterer-menu'
import { toast } from 'sonner'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select"
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { cn } from '@/lib/utils'

export default function AddCombosPage() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [fetching, setFetching] = useState(true)
    const [allItems, setAllItems] = useState<any[]>([])
    const [combos, setCombos] = useState<any[]>([])
    const [editingId, setEditingId] = useState<string | null>(null)

    const [formData, setFormData] = useState({
        name: '',
        price: '',
        dietaryType: 'veg',
        mealSlot: 'lunch',
        waterBottles: '0',
        suppliers: '',
        selectedItemIds: [] as string[]
    })

    const fetchData = async () => {
        try {
            const [itemsData, combosData] = await Promise.all([
                api.items.getAll(),
                api.combos.getAll()
            ])
            setAllItems(itemsData)
            setCombos(combosData)
        } catch (error) {
            toast.error('Failed to load asset registry')
        } finally {
            setFetching(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    const filteredItems = React.useMemo(() => {
        return allItems.filter(item =>
            item.dietaryType === formData.dietaryType &&
            item.mealSlot === formData.mealSlot
        )
    }, [allItems, formData.dietaryType, formData.mealSlot])

    const toggleItemSelection = (id: string) => {
        setFormData(prev => {
            const exists = prev.selectedItemIds.includes(id)
            return {
                ...prev,
                selectedItemIds: exists
                    ? prev.selectedItemIds.filter(itemId => itemId !== id)
                    : [...prev.selectedItemIds, id]
            }
        })
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (formData.selectedItemIds.length === 0) {
            toast.error('Protocol error: Package requires at least one asset module')
            return
        }
        setLoading(true)
        try {
            const payload = {
                ...formData,
                itemIds: formData.selectedItemIds
            }

            if (editingId) {
                await api.combos.update(editingId, payload)
                toast.success('Bundle architecture updated successfully')
            } else {
                await api.combos.create(payload)
                toast.success('New package deployed to catalog')
            }

            setFormData({
                name: '',
                price: '',
                dietaryType: 'veg',
                mealSlot: 'lunch',
                waterBottles: '0',
                suppliers: '',
                selectedItemIds: []
            })
            setEditingId(null)
            fetchData()
        } catch (error: any) {
            toast.error(error.message || 'Deployment protocol failed')
        } finally {
            setLoading(false)
        }
    }

    const handleEdit = (combo: any) => {
        setEditingId(combo.id)
        setFormData({
            name: combo.name,
            price: combo.price ? combo.price.toString() : '',
            dietaryType: combo.dietaryType || 'veg',
            mealSlot: combo.mealSlot || 'lunch',
            waterBottles: (combo.waterBottles || 0).toString(),
            suppliers: combo.suppliers || '',
            selectedItemIds: combo.items?.map((item: any) => item.id) || []
        })
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to terminate this bundle?')) {
            try {
                await api.combos.delete(id)
                toast.success('Package purged from registry')
                fetchData()
            } catch (error) {
                toast.error('Purge protocol failed')
            }
        }
    }

    const cancelEdit = () => {
        setEditingId(null)
        setFormData({
            name: '',
            price: '',
            dietaryType: 'veg',
            mealSlot: 'lunch',
            waterBottles: '0',
            suppliers: '',
            selectedItemIds: []
        })
    }

    return (
        <div className="flex flex-col min-h-screen relative overflow-x-hidden pb-20">
            <Header items={CATERER_MENU_ITEMS} baseHref="/caterer/dashboard" />

            {/* Background Image with Overlay */}
            <div
                className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1590650153855-d9e808231d41?auto=format&fit=crop&q=80')`,
                }}
            >
                <div className="absolute inset-0 bg-black/95 backdrop-blur-[2px]" />
            </div>

            <main className="relative z-10 flex-1 pt-24 pb-12 px-4 md:px-8">
                <div className="max-w-7xl mx-auto">
                    {/* Header Section */}
                    <div className="mb-12 animate-in fade-in slide-in-from-left-8 duration-700">
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-1 bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-400">Bundle Architect</span>
                            </div>
                            <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter italic uppercase leading-none">
                                Package <span className="text-emerald-500">Architecture</span>
                            </h1>
                            <p className="text-white/40 text-sm max-w-xl font-medium leading-relaxed">
                                Engineer sophisticated culinary bundles. Synchronize multiple asset modules into high-value operational packages for your clients.
                            </p>
                        </div>
                    </div>

                    <div className="grid lg:grid-cols-[480px_1fr] gap-12 items-start">
                        {/* Form Section */}
                        <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
                            <div className="glass-card rounded-[40px] border-white/10 overflow-hidden sticky top-24">
                                <div className={cn(
                                    "absolute top-0 left-0 w-full h-1.5 transition-all duration-700",
                                    editingId ? "bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.5)]" : "bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]"
                                )} />

                                <div className="p-8 border-b border-white/5 bg-white/[0.02]">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className={cn(
                                                "w-12 h-12 rounded-2xl flex items-center justify-center border transition-all duration-500",
                                                editingId ? "bg-amber-500/10 border-amber-500/20 text-amber-500" : "bg-emerald-500/10 border-emerald-500/20 text-emerald-500"
                                            )}>
                                                {editingId ? <Edit className="w-6 h-6" /> : <Package className="w-6 h-6" />}
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-black text-white/20 uppercase tracking-widest">{editingId ? 'Optimization Mode' : 'Structural Design'}</p>
                                                <h2 className="text-xl font-black text-white italic uppercase tracking-tight">{editingId ? 'Reconfigure Bundle' : 'New Bundle'}</h2>
                                            </div>
                                        </div>
                                        {editingId && (
                                            <button onClick={cancelEdit} className="w-8 h-8 rounded-full bg-white/5 border border-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                                                <X className="w-4 h-4 text-white/40" />
                                            </button>
                                        )}
                                    </div>
                                </div>

                                <div className="p-8 space-y-8 bg-white/[0.01]">
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <div className="space-y-2">
                                            <Label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-1">Package Designation</Label>
                                            <Input
                                                placeholder="e.g. EXECUTIVE SUITE BUNDLE..."
                                                value={formData.name}
                                                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                                                required
                                                className="h-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-emerald-500/50 transition-all font-bold tracking-widest uppercase text-sm px-6"
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-1">Asset Logic</Label>
                                                <Select
                                                    value={formData.dietaryType}
                                                    onValueChange={(v) => setFormData(prev => ({ ...prev, dietaryType: v, selectedItemIds: [] }))}
                                                >
                                                    <SelectTrigger className="h-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-emerald-500/50 transition-all font-bold tracking-widest uppercase text-[10px] px-6">
                                                        <SelectValue />
                                                    </SelectTrigger>
                                                    <SelectContent className="bg-[#050505] border-white/10 text-white rounded-2xl">
                                                        <SelectItem value="veg" className="focus:bg-emerald-500/20 text-[10px] font-black uppercase tracking-widest">Veg</SelectItem>
                                                        <SelectItem value="non-veg" className="focus:bg-red-500/20 text-[10px] font-black uppercase tracking-widest">Non-Veg</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                            <div className="space-y-2">
                                                <Label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-1">Sector Slot</Label>
                                                <Select
                                                    value={formData.mealSlot}
                                                    onValueChange={(v) => setFormData(prev => ({ ...prev, mealSlot: v, selectedItemIds: [] }))}
                                                >
                                                    <SelectTrigger className="h-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-emerald-500/50 transition-all font-bold tracking-widest uppercase text-[10px] px-6">
                                                        <SelectValue />
                                                    </SelectTrigger>
                                                    <SelectContent className="bg-[#050505] border-white/10 text-white rounded-2xl">
                                                        <SelectItem value="tiffin" className="focus:bg-blue-500/20 text-[10px] font-black uppercase tracking-widest">Tiffin</SelectItem>
                                                        <SelectItem value="lunch" className="focus:bg-blue-500/20 text-[10px] font-black uppercase tracking-widest">Lunch</SelectItem>
                                                        <SelectItem value="dinner" className="focus:bg-blue-500/20 text-[10px] font-black uppercase tracking-widest">Dinner</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            <div className="flex items-center justify-between px-1">
                                                <Label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em]">Module Integration</Label>
                                                <Badge variant="outline" className="text-[8px] font-black uppercase tracking-widest border-emerald-500/20 text-emerald-400 bg-emerald-500/5">
                                                    {filteredItems.length} Syncable Assets
                                                </Badge>
                                            </div>

                                            <div className="glass-card rounded-3xl border-white/5 bg-black/40 h-[280px] overflow-hidden flex flex-col">
                                                <div className="flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar">
                                                    {filteredItems.length === 0 ? (
                                                        <div className="flex flex-col items-center justify-center h-full text-center p-6 space-y-4 opacity-20">
                                                            <UtensilsCrossed className="w-10 h-10 text-white" />
                                                            <p className="text-[10px] font-black uppercase tracking-widest text-white leading-relaxed">
                                                                No asset modules detected for this configuration.
                                                            </p>
                                                            <Button type="button" variant="ghost" onClick={() => router.push('/caterer/items/add')} className="h-10 text-[9px] font-black uppercase tracking-widest border border-white/10 hover:bg-white/5 text-white">
                                                                Initialize Assets
                                                            </Button>
                                                        </div>
                                                    ) : (
                                                        filteredItems.map(item => {
                                                            const isSelected = formData.selectedItemIds.includes(item.id);
                                                            return (
                                                                <div
                                                                    key={item.id}
                                                                    onClick={() => toggleItemSelection(item.id)}
                                                                    className={cn(
                                                                        "flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 border cursor-pointer group",
                                                                        isSelected
                                                                            ? "bg-emerald-500/10 border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.1)]"
                                                                            : "bg-white/[0.02] border-white/5 hover:bg-white/[0.05]"
                                                                    )}
                                                                >
                                                                    <div className={cn(
                                                                        "w-5 h-5 rounded-md border flex items-center justify-center transition-colors",
                                                                        isSelected ? "bg-emerald-500 border-emerald-500" : "bg-black/40 border-white/10 group-hover:border-white/30"
                                                                    )}>
                                                                        {isSelected && <Check className="w-3 h-3 text-black" strokeWidth={4} />}
                                                                    </div>
                                                                    <div className="flex-1 min-w-0">
                                                                        <div className="flex justify-between items-center gap-4">
                                                                            <p className={cn(
                                                                                "text-xs font-bold truncate transition-colors",
                                                                                isSelected ? "text-white" : "text-white/40 group-hover:text-white/60"
                                                                            )}>{item.name}</p>
                                                                            <p className="text-[10px] font-black text-emerald-500 italic">₹{item.price}</p>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            );
                                                        })
                                                    )}
                                                </div>
                                            </div>
                                            <p className="text-[9px] font-black text-white/20 italic uppercase tracking-widest text-center">Module registry reflects current configuration parameters.</p>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-1">Liquid Support</Label>
                                                <div className="relative group">
                                                    <Droplets className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-500" />
                                                    <Input
                                                        type="number"
                                                        placeholder="QTY"
                                                        value={formData.waterBottles}
                                                        onChange={(e) => setFormData(prev => ({ ...prev, waterBottles: e.target.value }))}
                                                        className="pl-12 h-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-blue-500/50 transition-all font-bold tracking-widest px-6"
                                                    />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <Label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-1">Bundle Valuation (₹)</Label>
                                                <div className="relative group">
                                                    <span className="absolute left-6 top-1/2 -translate-y-1/2 font-black text-emerald-500 italic">₹</span>
                                                    <Input
                                                        type="number"
                                                        placeholder="0.00"
                                                        value={formData.price}
                                                        onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                                                        required
                                                        className="pl-12 h-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-emerald-500/50 focus:ring-emerald-500/20 transition-all font-black text-lg tracking-tighter italic px-6 shadow-3xl"
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <Label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-1">Personnel Parameters</Label>
                                            <div className="relative group">
                                                <Users className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-500" />
                                                <Input
                                                    placeholder="e.g. 2 SERVERS, 1 SUPERVISOR..."
                                                    value={formData.suppliers}
                                                    onChange={(e) => setFormData(prev => ({ ...prev, suppliers: e.target.value }))}
                                                    className="pl-12 h-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-purple-500/50 transition-all font-bold tracking-widest uppercase text-[10px] px-6"
                                                />
                                            </div>
                                        </div>

                                        <Button
                                            type="submit"
                                            className={cn(
                                                "w-full h-16 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] font-bold shadow-2xl transition-all duration-500 group",
                                                editingId
                                                    ? "bg-amber-600 hover:bg-amber-500 text-white shadow-amber-600/20"
                                                    : "bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/20"
                                            )}
                                            disabled={loading}
                                        >
                                            {loading ? (
                                                <Loader2 className="animate-spin mr-3 w-5 h-5" />
                                            ) : (
                                                <>
                                                    {editingId ? <Zap className="w-4 h-4 mr-3" /> : <ShieldCheck className="w-4 h-4 mr-3" />}
                                                    {editingId ? 'Update Structural Data' : 'Deploy Bundle Architecture'}
                                                </>
                                            )}
                                        </Button>
                                    </form>
                                </div>
                            </div>
                        </div>

                        {/* Bundle Registry Section */}
                        <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-1000">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="w-1.5 h-8 bg-white/20 rounded-full" />
                                    <h2 className="text-2xl font-black text-white italic uppercase tracking-tight flex items-center">
                                        Package <span className="text-emerald-500 mx-2">Registry</span>
                                        <span className="text-white/20 ml-4 font-mono not-italic text-sm">[{combos.length}]</span>
                                    </h2>
                                </div>
                            </div>

                            {fetching ? (
                                <div className="flex flex-col items-center justify-center py-40 gap-4">
                                    <Loader2 className="w-10 h-10 animate-spin text-emerald-500/20" />
                                    <p className="text-[10px] font-black text-white/10 uppercase tracking-widest">Hydrating Archive</p>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    {combos.length === 0 ? (
                                        <div className="glass-card p-32 rounded-[50px] border-white/5 bg-white/[0.01] text-center">
                                            <Layers className="w-20 h-20 mx-auto text-white/10 mb-8" />
                                            <p className="text-white/30 text-sm font-black uppercase tracking-[0.3em] italic">No bundle architectures registered.</p>
                                        </div>
                                    ) : (
                                        combos.map((combo, index) => (
                                            <div
                                                key={combo.id}
                                                className="glass-card rounded-[40px] border-white/10 group hover:border-emerald-500/40 hover:bg-white/[0.04] transition-all duration-500 animate-in fade-in slide-in-from-bottom-6"
                                                style={{ animationDelay: `${index * 100}ms` }}
                                            >
                                                <div className="p-8 md:p-10">
                                                    <div className="flex flex-col md:flex-row justify-between gap-8 mb-8">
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
                                                            <h3 className="text-3xl font-black text-white italic uppercase tracking-tighter group-hover:text-emerald-500 transition-colors">
                                                                {combo.name}
                                                            </h3>
                                                            <p className="text-[9px] font-black text-white/20 uppercase tracking-[0.3em]">Module UID: {combo.id.split('-')[0]}</p>
                                                        </div>

                                                        <div className="flex flex-col md:items-end justify-center">
                                                            <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] mb-1">Bundle Valuation</p>
                                                            <div className="px-8 py-3 rounded-2xl bg-white/5 border border-white/5 font-black text-emerald-400 italic text-3xl tracking-tighter">
                                                                ₹{combo.price?.toLocaleString()}
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className="grid md:grid-cols-2 gap-10">
                                                        <div className="space-y-4">
                                                            <p className="text-[10px] font-black text-white/20 uppercase tracking-widest flex items-center gap-3">
                                                                <span className="w-5 h-[1px] bg-white/10" /> Integrated Modules
                                                            </p>
                                                            <div className="flex flex-wrap gap-2">
                                                                {combo.items?.map((item: any) => (
                                                                    <div key={item.id} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/5 group-hover:border-emerald-500/20 transition-all">
                                                                        <UtensilsCrossed className="w-3 h-3 text-white/20 group-hover:text-emerald-400 transition-colors" />
                                                                        <span className="text-[10px] font-bold text-white/40 group-hover:text-white/60 transition-colors uppercase tracking-widest">{item.name}</span>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>

                                                        <div className="space-y-4">
                                                            <p className="text-[10px] font-black text-white/20 uppercase tracking-widest flex items-center gap-3">
                                                                <span className="w-5 h-[1px] bg-white/10" /> Support Parameters
                                                            </p>
                                                            <div className="grid grid-cols-2 gap-4">
                                                                <div className="glass-card p-4 rounded-2xl bg-white/[0.02] border-white/5">
                                                                    <div className="flex items-center gap-3 text-blue-400 mb-1">
                                                                        <Droplets className="w-4 h-4" />
                                                                        <span className="text-[16px] font-black italic tracking-tighter">{combo.waterBottles || 0}</span>
                                                                    </div>
                                                                    <p className="text-[8px] font-black text-white/20 uppercase tracking-widest">Liquid Asset</p>
                                                                </div>
                                                                <div className="glass-card p-4 rounded-2xl bg-white/[0.02] border-white/5">
                                                                    <div className="flex items-center gap-3 text-purple-400 mb-1">
                                                                        <Users className="w-4 h-4" />
                                                                        <span className="text-[10px] font-black uppercase tracking-widest truncate">{combo.suppliers || 'Standard'}</span>
                                                                    </div>
                                                                    <p className="text-[8px] font-black text-white/20 uppercase tracking-widest">Personnel</p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className="mt-10 pt-8 border-t border-white/5 flex items-center justify-end gap-4 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-4 transition-all duration-500">
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            className="h-12 px-8 bg-white/5 hover:bg-emerald-600 hover:text-white transition-all text-white/40 rounded-2xl border border-white/5 text-[9px] font-black uppercase tracking-widest"
                                                            onClick={() => handleEdit(combo)}
                                                        >
                                                            <Edit className="w-4 h-4 mr-3" /> Reconfigure
                                                        </Button>
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            className="h-12 px-8 bg-white/5 hover:bg-red-600 hover:text-white transition-all text-white/40 rounded-2xl border border-white/5 text-[9px] font-black uppercase tracking-widest"
                                                            onClick={() => handleDelete(combo.id)}
                                                        >
                                                            <Trash className="w-4 h-4 mr-3" /> Terminate
                                                        </Button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            )}

                            <div className="glass-card p-10 rounded-[50px] border-white/5 bg-white/[0.01]">
                                <h4 className="text-[10px] font-black text-white/20 uppercase tracking-widest mb-4">Architecture Protocol</h4>
                                <p className="text-[10px] text-white/30 font-bold leading-relaxed tracking-wide">
                                    Package integrity is dependent on module availability. Modifying individual assets will propagate across all linked bundle architectures in real-time.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}

function Check(props: any) {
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
            <polyline points="20 6 9 17 4 12" />
        </svg>
    )
}
