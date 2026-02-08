'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/auth-context'
import { Header } from '@/components/header'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { Trash, Plus } from 'lucide-react'
import { api } from '@/lib/api'
import { CATERER_MENU_ITEMS } from '@/lib/caterer-menu'
import { toast } from 'sonner'

export default function AddServicePage() {
    const { user } = useAuth()
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [serviceType, setServiceType] = useState<'caterer' | 'master'>('caterer')

    // Common Fields
    const [name, setName] = useState('')

    // Caterer Fields
    const [items, setItems] = useState<string[]>([''])
    const [amount, setAmount] = useState('')
    const [waterBottles, setWaterBottles] = useState(false)
    const [suppliers, setSuppliers] = useState(false)

    // Master Fields
    const [foodMembers, setFoodMembers] = useState('')

    const handleAddItem = () => {
        setItems([...items, ''])
    }

    const handleRemoveItem = (index: number) => {
        const newItems = items.filter((_, i) => i !== index)
        setItems(newItems)
    }

    const handleItemChange = (index: number, value: string) => {
        const newItems = [...items]
        newItems[index] = value
        setItems(newItems)
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!user) {
            toast.error("You must be logged in to add a service")
            return
        }

        setLoading(true)

        try {
            const serviceData = {
                name,
                type: serviceType,
                amount: parseFloat(amount),
                ...(serviceType === 'caterer' ? {
                    items: items.filter(i => i.trim() !== ''),
                    waterBottles,
                    suppliers,
                } : {
                    foodMembers,
                })
            }

            await api.services.create(serviceData)
            toast.success("Service created successfully!")

            // Navigate after a delay to show toast
            setTimeout(() => {
                router.push('/caterer/services')
            }, 2000)
        } catch (error: any) {
            console.error('Error adding service:', error)
            toast.error(`Failed to add service: ${error.message}`)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex flex-col min-h-screen bg-background">
            <Header items={CATERER_MENU_ITEMS} baseHref="/caterer/dashboard" />

            <div className="flex-1 overflow-auto bg-gradient-to-b from-emerald-500/5 to-background p-8">
                <div className="max-w-2xl mx-auto">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold mb-2">Add New Service</h1>
                        <p className="text-muted-foreground">Create a new service listing for your customers</p>
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle>Service Details</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-6">

                                {/* Service Type Selection */}
                                <div className="space-y-2">
                                    <Label>Service Type</Label>
                                    <Select
                                        value={serviceType}
                                        onValueChange={(value: 'caterer' | 'master') => setServiceType(value)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select type" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="caterer">Caters</SelectItem>
                                            <SelectItem value="master">Masters</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* Name Field (Common) */}
                                <div className="space-y-2">
                                    <Label>Service Name</Label>
                                    <Input
                                        placeholder="e.g. Wedding Catering"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                    />
                                </div>

                                {/* Caterer Conditional Fields */}
                                {serviceType === 'caterer' && (
                                    <>
                                        <div className="space-y-2">
                                            <Label>Items (Menu)</Label>
                                            <div className="space-y-2">
                                                {items.map((item, index) => (
                                                    <div key={index} className="flex gap-2">
                                                        <Input
                                                            placeholder={`Item ${index + 1}`}
                                                            value={item}
                                                            onChange={(e) => handleItemChange(index, e.target.value)}
                                                        />
                                                        {items.length > 1 && (
                                                            <Button
                                                                type="button"
                                                                variant="ghost"
                                                                size="icon"
                                                                onClick={() => handleRemoveItem(index)}
                                                            >
                                                                <Trash className="h-4 w-4 text-destructive" />
                                                            </Button>
                                                        )}
                                                    </div>
                                                ))}
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    size="sm"
                                                    className="mt-2"
                                                    onClick={handleAddItem}
                                                >
                                                    <Plus className="h-4 w-4 mr-2" /> Add Item
                                                </Button>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <Label>Amount</Label>
                                            <Input
                                                type="number"
                                                placeholder="0.00"
                                                value={amount}
                                                onChange={(e) => setAmount(e.target.value)}
                                                required
                                            />
                                        </div>

                                        <div className="flex flex-col gap-4 pt-2">
                                            <div className="flex items-center space-x-2">
                                                <input
                                                    type="checkbox"
                                                    id="waterBottles"
                                                    className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                                                    checked={waterBottles}
                                                    onChange={(e) => setWaterBottles(e.target.checked)}
                                                />
                                                <Label htmlFor="waterBottles">Include Water Bottles</Label>
                                            </div>

                                            <div className="flex items-center space-x-2">
                                                <input
                                                    type="checkbox"
                                                    id="suppliers"
                                                    className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                                                    checked={suppliers}
                                                    onChange={(e) => setSuppliers(e.target.checked)}
                                                />
                                                <Label htmlFor="suppliers">Include Suppliers</Label>
                                            </div>
                                        </div>
                                    </>
                                )}

                                {/* Master Conditional Fields */}
                                {serviceType === 'master' && (
                                    <>
                                        <div className="space-y-2">
                                            <Label>Food Members</Label>
                                            <Input
                                                placeholder="e.g. 2 Chefs, 3 Helpers"
                                                value={foodMembers}
                                                onChange={(e) => setFoodMembers(e.target.value)}
                                                required
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <Label>Total Amount</Label>
                                            <Input
                                                type="number"
                                                placeholder="0.00"
                                                value={amount}
                                                onChange={(e) => setAmount(e.target.value)}
                                                required
                                            />
                                        </div>
                                    </>
                                )}

                                <div className="pt-4">
                                    <Button type="submit" className="w-full" disabled={loading}>
                                        {loading ? 'Saving...' : 'Add Service'}
                                    </Button>
                                </div>

                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
