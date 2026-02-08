'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Header } from '@/components/header'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Loader2, Upload, X } from 'lucide-react'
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

export default function EditItemPage({ params }: { params: { id: string } }) {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [fetching, setFetching] = useState(true)
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        dietaryType: 'veg',
        mealSlot: 'lunch',
        image: null as string | null,
        imageUrl: null as string | null
    })

    useEffect(() => {
        const fetchItem = async () => {
            try {
                const data = await api.items.getAll() // Assuming we filter for now or add getOne
                const item = data.find((i: any) => i.id === params.id)
                if (item) {
                    setFormData({
                        name: item.name,
                        price: item.price.toString(),
                        dietaryType: item.dietaryType || 'veg',
                        mealSlot: item.mealSlot || 'lunch',
                        image: null,
                        imageUrl: item.imageUrl
                    })
                }
            } catch (error) {
                toast.error('Failed to load item')
            } finally {
                setFetching(false)
            }
        }
        fetchItem()
    }, [params.id])

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            const reader = new FileReader()
            reader.onloadend = () => {
                setFormData({ ...formData, image: reader.result as string })
            }
            reader.readAsDataURL(file)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        try {
            await api.items.update(params.id, formData)
            toast.success('Item updated successfully')
            router.push('/caterer/items')
        } catch (error: any) {
            toast.error(error.message || 'Update failed')
        } finally {
            setLoading(false)
        }
    }

    if (fetching) return <div className="flex justify-center py-12"><Loader2 className="animate-spin" /></div>

    return (
        <div className="flex flex-col min-h-screen bg-background">
            <Header items={CATERER_MENU_ITEMS} baseHref="/caterer/dashboard" />
            <div className="flex-1 p-8 max-w-2xl mx-auto w-full">
                <h1 className="text-3xl font-bold mb-8">Edit Item</h1>
                <Card>
                    <CardHeader><CardTitle>Update Details</CardTitle></CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <Label>Item Name</Label>
                                <Input
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Dietary Type</Label>
                                    <Select value={formData.dietaryType} onValueChange={(value) => setFormData({ ...formData, dietaryType: value })}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select type" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="veg">Veg</SelectItem>
                                            <SelectItem value="non-veg">Non-Veg</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label>Meal Slot</Label>
                                    <Select value={formData.mealSlot} onValueChange={(value) => setFormData({ ...formData, mealSlot: value })}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select slot" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="tiffin">Tiffin</SelectItem>
                                            <SelectItem value="lunch">Lunch</SelectItem>
                                            <SelectItem value="dinner">Dinner</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label>Price (₹)</Label>
                                <Input
                                    type="number"
                                    value={formData.price}
                                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label>Item Image</Label>
                                {(formData.image || formData.imageUrl) && (
                                    <div className="relative aspect-video w-full rounded-lg overflow-hidden group mb-4">
                                        <img src={formData.image || formData.imageUrl!} className="w-full h-full object-cover" />
                                        <button
                                            type="button"
                                            onClick={() => setFormData({ ...formData, image: null, imageUrl: null })}
                                            className="absolute top-2 right-2 bg-black/50 p-1 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>
                                )}
                                {!formData.image && !formData.imageUrl && (
                                    <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted">
                                        <Upload className="w-8 h-8 text-muted-foreground mb-2" />
                                        <span className="text-sm">Change Image</span>
                                        <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                                    </label>
                                )}
                            </div>

                            <Button type="submit" className="w-full" disabled={loading}>
                                {loading ? 'Saving...' : 'Update Item'}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
