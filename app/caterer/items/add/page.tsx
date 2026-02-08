'use client'

import * as React from 'react'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Header } from '@/components/header'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
    Loader2,
    Upload,
    X,
    Edit,
    Trash,
    LayoutGrid,
    Package,
    PlusCircle,
    UtensilsCrossed,
    Sparkles,
    ChevronRight,
    ShieldCheck,
    Zap,
    IndianRupee
} from 'lucide-react'
import { api } from '@/lib/api'
import { CATERER_MENU_ITEMS } from '@/lib/caterer-menu'
import { toast } from 'sonner'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

export default function AddItemPage() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [fetching, setFetching] = useState(true)
    const [items, setItems] = useState<any[]>([])
    const [editingId, setEditingId] = useState<string | null>(null)
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        dietaryType: 'veg',
        mealSlot: 'lunch',
        image: null as string | null,
        imageUrl: null as string | null
    })

    const fetchItems = async () => {
        try {
            const data = await api.items.getAll()
            setItems(data)
        } catch (error) {
            toast.error('Failed to load asset registry')
        } finally {
            setFetching(false)
        }
    }

    useEffect(() => {
        fetchItems()
    }, [])

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                toast.error('Image size exceeds 5MB limit')
                return
            }
            const reader = new FileReader()
            reader.onloadend = () => {
                setFormData(prev => ({ ...prev, image: reader.result as string }))
            }
            reader.readAsDataURL(file)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        try {
            if (editingId) {
                await api.items.update(editingId, formData)
                toast.success('Registry updated successfully')
            } else {
                await api.items.create(formData)
                toast.success('Asset deployed to catalog')
            }
            setFormData({
                name: '',
                price: '',
                dietaryType: 'veg',
                mealSlot: 'lunch',
                image: null,
                imageUrl: null
            })
            setEditingId(null)
            fetchItems()
        } catch (error: any) {
            toast.error(error.message || 'Deployment protocol failed')
        } finally {
            setLoading(false)
        }
    }

    const handleEdit = (item: any) => {
        setEditingId(item.id)
        setFormData({
            name: item.name,
            price: item.price ? item.price.toString() : '',
            dietaryType: item.dietaryType || 'veg',
            mealSlot: item.mealSlot || 'lunch',
            image: null,
            imageUrl: item.imageUrl
        })
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to terminate this asset?')) {
            try {
                await api.items.delete(id)
                toast.success('Asset purged from registry')
                fetchItems()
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
            image: null,
            imageUrl: null
        })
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
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-1 bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-400">Merchant Terminal</span>
                            </div>
                            <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter italic uppercase leading-none">
                                {editingId ? 'Modify' : 'Initialize'} <span className="text-emerald-500">Asset</span>
                            </h1>
                            <p className="text-white/40 text-sm max-w-xl font-medium leading-relaxed">
                                {editingId ? 'Calibrating existing module parameters. Ensure all data fields are synchronized before deployment.' : 'Launch new culinary modules into the storefront network. Deploy assets with high-precision parameters.'}
                            </p>
                        </div>
                    </div>

                    <div className="grid lg:grid-cols-[450px_1fr] gap-12 items-start">
                        {/* Form Section */}
                        <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
                            <div className="glass-card rounded-[40px] border-white/10 overflow-hidden sticky top-24 relative">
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
                                                {editingId ? <Edit className="w-6 h-6" /> : <PlusCircle className="w-6 h-6" />}
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-black text-white/20 uppercase tracking-widest">{editingId ? 'Calibration Mode' : 'Execution Mode'}</p>
                                                <h2 className="text-xl font-black text-white italic uppercase tracking-tight">{editingId ? 'Modify Data' : 'New Entry'}</h2>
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
                                            <Label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-1">Asset Identity</Label>
                                            <Input
                                                placeholder="ENTER MODULE NAME..."
                                                value={formData.name}
                                                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                                                required
                                                className="h-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-emerald-500/50 focus:ring-emerald-500/20 transition-all font-bold tracking-widest uppercase text-sm px-6"
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-1">Dietary Logic</Label>
                                                <Select value={formData.dietaryType} onValueChange={(v) => setFormData(prev => ({ ...prev, dietaryType: v }))}>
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
                                                <Label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-1">Deployment Slot</Label>
                                                <Select value={formData.mealSlot} onValueChange={(v) => setFormData(prev => ({ ...prev, mealSlot: v }))}>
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

                                        <div className="space-y-2">
                                            <Label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-1">Valuation (₹)</Label>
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

                                        <div className="space-y-2">
                                            <Label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-1">Visual Asset</Label>
                                            <div className="flex flex-col gap-4">
                                                {(formData.image || formData.imageUrl) ? (
                                                    <div className="relative aspect-video w-full rounded-3xl overflow-hidden group border border-white/10 shadow-2xl bg-white/5">
                                                        <img src={formData.image || formData.imageUrl!} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                                                            <button
                                                                type="button"
                                                                onClick={() => setFormData(prev => ({ ...prev, image: null, imageUrl: null }))}
                                                                className="w-12 h-12 rounded-2xl bg-red-600 text-white flex items-center justify-center hover:bg-red-500 transition-colors shadow-2xl shadow-red-600/30"
                                                            >
                                                                <X className="w-5 h-5" />
                                                            </button>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <label className="flex flex-col items-center justify-center w-full h-44 bg-white/5 border-2 border-dashed border-white/10 rounded-3xl cursor-pointer hover:bg-white/[0.08] hover:border-emerald-500/50 transition-all group">
                                                        <Upload className="w-8 h-8 text-white/20 group-hover:text-emerald-500 transition-colors mb-3" />
                                                        <span className="text-[10px] font-black text-white/20 uppercase tracking-widest group-hover:text-white transition-colors">Capture Asset Photo</span>
                                                        <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                                                    </label>
                                                )}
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
                                                <Loader2 className="animate-spin mr-3 w-5 h-5 text-white" />
                                            ) : (
                                                <>
                                                    {editingId ? <Zap className="w-4 h-4 mr-3 group-hover:rotate-12 transition-transform" /> : <ShieldCheck className="w-4 h-4 mr-3 group-hover:scale-110 transition-transform" />}
                                                    {editingId ? 'Push Parameter Update' : 'Initialize Asset Deployment'}
                                                </>
                                            )}
                                        </Button>
                                    </form>
                                </div>
                            </div>
                        </div>

                        {/* Inventory Grid Section */}
                        <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-1000">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="w-1.5 h-8 bg-white/20 rounded-full" />
                                    <h2 className="text-2xl font-black text-white italic uppercase tracking-tight flex items-center">
                                        Active Catalog <span className="text-white/20 ml-4 font-mono not-italic text-sm">[{items.length}]</span>
                                    </h2>
                                </div>
                            </div>

                            {fetching ? (
                                <div className="flex flex-col items-center justify-center py-40 gap-4">
                                    <Loader2 className="w-10 h-10 animate-spin text-emerald-500/20" />
                                    <p className="text-[10px] font-black text-white/10 uppercase tracking-widest">Reading Stream</p>
                                </div>
                            ) : (
                                <div className="grid sm:grid-cols-2 gap-6">
                                    {items.length === 0 ? (
                                        <div className="sm:col-span-2 glass-card p-20 rounded-[40px] border-white/5 bg-white/[0.01] text-center">
                                            <Package className="w-12 h-12 mx-auto mb-6 text-white/10" />
                                            <p className="text-white/20 text-[10px] font-black uppercase tracking-widest italic">Registry is currently void.</p>
                                        </div>
                                    ) : (
                                        items.map((item, index) => (
                                            <div
                                                key={item.id}
                                                className="glass-card rounded-[40px] border-white/10 p-6 group hover:border-emerald-500/40 hover:bg-white/[0.04] transition-all duration-500 animate-in fade-in slide-in-from-bottom-4"
                                                style={{ animationDelay: `${index * 50}ms` }}
                                            >
                                                <div className="flex gap-6">
                                                    <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/5 overflow-hidden flex-shrink-0 group-hover:scale-105 transition-transform duration-500">
                                                        {item.imageUrl ? (
                                                            <img src={item.imageUrl} className="w-full h-full object-cover" />
                                                        ) : (
                                                            <div className="flex items-center justify-center h-full"><UtensilsCrossed className="w-6 h-6 text-white/10" /></div>
                                                        )}
                                                    </div>
                                                    <div className="flex-1 min-w-0 space-y-2">
                                                        <div className="flex items-center gap-2">
                                                            <Badge className={cn(
                                                                "text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full border-0",
                                                                item.dietaryType === 'veg' ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"
                                                            )}>
                                                                {item.dietaryType}
                                                            </Badge>
                                                            <Badge className="text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border-0">
                                                                {item.mealSlot}
                                                            </Badge>
                                                        </div>
                                                        <h3 className="text-lg font-black text-white italic uppercase tracking-tight truncate group-hover:text-emerald-500 transition-colors">{item.name}</h3>
                                                        <p className="font-black text-emerald-500 text-sm italic tracking-tighter uppercase leading-none">₹{item.price?.toLocaleString()}</p>
                                                    </div>
                                                </div>

                                                <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-end gap-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        className="h-10 w-10 p-0 bg-white/5 hover:bg-emerald-600 hover:text-white transition-all text-white/40 rounded-xl border border-white/5"
                                                        onClick={() => handleEdit(item)}
                                                    >
                                                        <Edit className="w-4 h-4" />
                                                    </Button>
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        className="h-10 w-10 p-0 bg-white/5 hover:bg-red-600 hover:text-white transition-all text-white/40 rounded-xl border border-white/5"
                                                        onClick={() => handleDelete(item.id)}
                                                    >
                                                        <Trash className="w-4 h-4" />
                                                    </Button>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            )}

                            <div className="glass-card p-10 rounded-[50px] border-white/5 bg-white/[0.01]">
                                <h4 className="text-[10px] font-black text-white/20 uppercase tracking-widest mb-4">Operational Protocol</h4>
                                <p className="text-[10px] text-white/30 font-bold leading-relaxed tracking-wide">
                                    All assets deployed to the catalog are subjected to real-time verification. Ensure visual representation accurately depicts the module identity to maintain deployment trust-ratio.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
