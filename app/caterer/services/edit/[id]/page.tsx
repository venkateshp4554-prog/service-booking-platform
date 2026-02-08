'use client'

import { useState, useEffect } from 'react'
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
import type { Service } from '@/lib/types'

import { CATERER_MENU_ITEMS } from '@/lib/caterer-menu'
import { api } from '@/lib/api'
import { toast } from 'sonner'


export default function EditServicePage({ params }: { params: { id: string } }) {
    const { user } = useAuth()
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [fetching, setFetching] = useState(true)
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

    useEffect(() => {
        if (user && params.id) {
            const fetchService = async () => {
                try {
                    const services = await api.services.getAll()
                    const service = services.find((s: Service) => s.id === params.id)

                    if (service && service.catererId === user.id) {
                        setName(service.name)
                        setServiceType(service.type)
                        // Ensure amount is handled as string for input
                        setAmount(service.amount?.toString() || '')

                        if (service.type === 'caterer') {
                            setItems(service.items || [''])
                            setWaterBottles(service.waterBottles || false)
                            setSuppliers(service.suppliers || false)
                        } else {
                            setFoodMembers(service.foodMembers || '')
                        }
                    } else {
                        // Service not found or unauthorized
                        toast.error('Service not found')
                        router.push('/caterer/services')
                    }
                } catch (error) {
                    console.error('Error fetching service:', error)
                    toast.error('Failed to load service details')
                } finally {
                    setFetching(false)
                }
            }

            fetchService()
        }
    }, [user, params.id, router])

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
        if (!user) return

        setLoading(true)

        try {
            const updatedService = {
                name,
                type: serviceType,
                isActive: true,
                // Conditional fields
                ...(serviceType === 'caterer' ? {
                    items: items.filter(i => i.trim() !== ''),
                    amount: parseFloat(amount),
                    waterBottles,
                    suppliers,
                } : {
                    foodMembers,
                    amount: parseFloat(amount),
                })
            }

            await api.services.update(params.id, updatedService)

            toast.success('Service updated successfully')

            setTimeout(() => {
                router.push('/caterer/services')
            }, 1000)

        } catch (error) {
            console.error('Error updating service:', error)
            toast.error('Failed to update service')
        } finally {
            setLoading(false)
        }
    }

    if (fetching) {
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>
    }

    return (
        <div className="flex flex-col min-h-screen bg-background">
            <Header items={CATERER_MENU_ITEMS} baseHref="/caterer/dashboard" />

            <div className="flex-1 overflow-auto bg-gradient-to-b from-emerald-500/5 to-background p-8">
                <div className="max-w-2xl mx-auto">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold mb-2">Edit Service</h1>
                        <p className="text-muted-foreground">Update your service details</p>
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
                                        {loading ? 'Updating...' : 'Update Service'}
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
