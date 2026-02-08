'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/auth-context'
import { Header } from '@/components/header'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Plus, Loader2, UtensilsCrossed, LayoutGrid } from 'lucide-react'
import { api } from '@/lib/api'
import { CATERER_MENU_ITEMS } from '@/lib/caterer-menu'
import { toast } from 'sonner'

export default function AddCatererServicePage() {
    const { user } = useAuth()
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [fetchingItems, setFetchingItems] = useState(true)

    const [name, setName] = useState('')
    const [mealSlot, setMealSlot] = useState('lunch')
    const [dietaryType, setDietaryType] = useState('veg')
    const [serviceCategory, setServiceCategory] = useState<'item' | 'combo'>('item')

    const [availableItems, setAvailableItems] = useState<any[]>([])
    const [availableCombos, setAvailableCombos] = useState<any[]>([])
    const [selectedIds, setSelectedIds] = useState<string[]>([])
    const [amountPerHead, setAmountPerHead] = useState('')

    useEffect(() => {
        const loadData = async () => {
            try {
                const [items, combos] = await Promise.all([
                    api.items.getAll(),
                    api.combos.getAll()
                ])
                setAvailableItems(items)
                setAvailableCombos(combos)
            } catch (error) {
                toast.error("Failed to load catalog")
            } finally {
                setFetchingItems(false)
            }
        }
        loadData()
    }, [])

    const toggleSelection = (id: string) => {
        setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id])
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (selectedIds.length === 0) return toast.error("Select at least one item/combo")
        setLoading(true)
        try {
            await api.services.create({
                name,
                type: 'caterer',
                mealSlot,
                dietaryType,
                serviceCategory,
                amountPerHead: parseFloat(amountPerHead),
                // Send selected IDs based on category
                itemIds: serviceCategory === 'item' ? selectedIds : [],
                comboIds: serviceCategory === 'combo' ? selectedIds : []
            })
            toast.success("Service added!")
            router.push('/caterer/services')
        } catch (error: any) {
            toast.error(error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex flex-col min-h-screen bg-background">
            <Header items={CATERER_MENU_ITEMS} baseHref="/caterer/dashboard" />
            <div className="flex-1 p-8">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-3xl font-bold mb-8">Add Caterer Service</h1>
                    <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-8">
                        <Card>
                            <CardHeader><CardTitle>Configurations</CardTitle></CardHeader>
                            <CardContent className="space-y-4">
                                <Input placeholder="Service Name" value={name} onChange={e => setName(e.target.value)} required />
                                <Select value={mealSlot} onValueChange={setMealSlot}>
                                    <SelectTrigger><SelectValue placeholder="Meal Slot" /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="tiffin">Tiffin</SelectItem>
                                        <SelectItem value="lunch">Lunch</SelectItem>
                                        <SelectItem value="dinner">Dinner</SelectItem>
                                    </SelectContent>
                                </Select>
                                <Select value={dietaryType} onValueChange={setDietaryType}>
                                    <SelectTrigger><SelectValue placeholder="Dietary Type" /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="veg">Veg</SelectItem>
                                        <SelectItem value="non-veg">Non-Veg</SelectItem>
                                    </SelectContent>
                                </Select>
                                <Input type="number" placeholder="Price per Head" value={amountPerHead} onChange={e => setAmountPerHead(e.target.value)} required />
                            </CardContent>
                        </Card>
                        <Card className="flex flex-col min-h-[300px]">
                            <CardHeader>
                                <div className="flex bg-muted p-1 rounded-lg">
                                    <Button type="button" variant={serviceCategory === 'item' ? 'secondary' : 'ghost'} className="flex-1" onClick={() => { setServiceCategory('item'); setSelectedIds([]); }}>Items</Button>
                                    <Button type="button" variant={serviceCategory === 'combo' ? 'secondary' : 'ghost'} className="flex-1" onClick={() => { setServiceCategory('combo'); setSelectedIds([]); }}>Combos</Button>
                                </div>
                            </CardHeader>
                            <CardContent className="flex-1 overflow-auto">
                                {fetchingItems ? (
                                    <div className="flex justify-center py-8"><Loader2 className="animate-spin" /></div>
                                ) : (serviceCategory === 'item' ? availableItems : availableCombos).length === 0 ? (
                                    <p className="text-center text-muted-foreground py-8">No {serviceCategory === 'item' ? 'items' : 'combos'} found in your catalog.</p>
                                ) : (
                                    (serviceCategory === 'item' ? availableItems : availableCombos).map(it => (
                                        <div key={it.id} className="flex items-center space-x-2 p-2 hover:bg-muted rounded cursor-pointer" onClick={() => toggleSelection(it.id)}>
                                            <Checkbox checked={selectedIds.includes(it.id)} onCheckedChange={() => toggleSelection(it.id)} />
                                            <span>{it.name} (₹{it.price})</span>
                                        </div>
                                    ))
                                )}
                            </CardContent>
                        </Card>
                        <Button type="submit" className="md:col-span-2 py-6 text-lg" disabled={loading}>
                            {loading ? <Loader2 className="mr-2 animate-spin" /> : null}
                            Save Service
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    )
}
