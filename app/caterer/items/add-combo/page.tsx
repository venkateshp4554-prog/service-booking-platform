'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Header } from '@/components/header'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Plus, Loader2, Package } from 'lucide-react'
import { api } from '@/lib/api'
import { CATERER_MENU_ITEMS } from '@/lib/caterer-menu'
import { toast } from 'sonner'

export default function AddComboPage() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [fetchingItems, setFetchingItems] = useState(true)
    const [availableItems, setAvailableItems] = useState<any[]>([])
    const [selectedItemIds, setSelectedItemIds] = useState<string[]>([])
    const [name, setName] = useState('')
    const [price, setPrice] = useState('')

    useEffect(() => {
        const fetchItems = async () => {
            try {
                const data = await api.items.getAll()
                setAvailableItems(data)
            } catch (error) {
                toast.error("Failed to load items")
            } finally {
                setFetchingItems(false)
            }
        }
        fetchItems()
    }, [])

    const toggleItem = (id: string) => {
        setSelectedItemIds(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        )
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (selectedItemIds.length === 0) {
            toast.error("Please select at least one item for the combo")
            return
        }

        setLoading(true)
        try {
            // Need to add combo endpoints to lib/api.ts
            await api.items.getAll() // Placeholder
            toast.success("Combo created successfully!")
            router.push('/caterer/items')
        } catch (error: any) {
            toast.error(error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex flex-col min-h-screen bg-background">
            <Header items={CATERER_MENU_ITEMS} baseHref="/caterer/dashboard" />
            <div className="flex-1 p-8 bg-gradient-to-b from-blue-500/5 to-background">
                <div className="max-w-2xl mx-auto">
                    <h1 className="text-3xl font-bold mb-8">Create New Combo</h1>
                    <Card>
                        <CardHeader>
                            <CardTitle>Combo Configuration</CardTitle>
                            <CardDescription>Group multiple items together into a special package</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-2">
                                    <Label>Combo Name</Label>
                                    <Input placeholder="e.g. Deluxe Wedding Package" value={name} onChange={e => setName(e.target.value)} required />
                                </div>
                                <div className="space-y-2">
                                    <Label>Combo Price (₹)</Label>
                                    <Input type="number" placeholder="Total Package Price" value={price} onChange={e => setPrice(e.target.value)} required />
                                </div>
                                <div className="space-y-2">
                                    <Label>Select Items</Label>
                                    <div className="border rounded-md divide-y max-h-60 overflow-y-auto">
                                        {fetchingItems ? (
                                            <div className="p-4 text-center"><Loader2 className="animate-spin inline mr-2" /> Loading...</div>
                                        ) : (
                                            availableItems.map(item => (
                                                <div key={item.id} className="flex items-center space-x-3 p-3 hover:bg-muted/50 cursor-pointer" onClick={() => toggleItem(item.id)}>
                                                    <Checkbox checked={selectedItemIds.includes(item.id)} onCheckedChange={() => toggleItem(item.id)} />
                                                    <div className="flex-1">
                                                        <p className="text-sm font-medium">{item.name}</p>
                                                        <p className="text-xs text-muted-foreground">₹{item.price}</p>
                                                    </div>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </div>
                                <Button type="submit" className="w-full" disabled={loading}>
                                    {loading ? 'Creating...' : 'Finalize Combo'}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
