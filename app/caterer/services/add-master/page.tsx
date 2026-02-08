'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/auth-context'
import { Header } from '@/components/header'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Plus, Loader2 } from 'lucide-react'
import { api } from '@/lib/api'
import { CATERER_MENU_ITEMS } from '@/lib/caterer-menu'
import { toast } from 'sonner'

export default function AddMasterServicePage() {
    const { user } = useAuth()
    const router = useRouter()
    const [loading, setLoading] = useState(false)

    const [name, setName] = useState('')
    const [foodMembers, setFoodMembers] = useState('')
    const [amount, setAmount] = useState('')

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!user) return

        setLoading(true)
        try {
            const data = {
                name,
                type: 'master',
                foodMembers,
                amount: parseFloat(amount),
            }
            await api.services.create(data)
            toast.success("Master service added successfully!")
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

            <div className="flex-1 p-8 bg-gradient-to-b from-emerald-500/5 to-background">
                <div className="max-w-2xl mx-auto">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold">Add Master Service</h1>
                        <p className="text-muted-foreground">List professional cooking staff services</p>
                    </div>

                    <Card>
                        <CardHeader><CardTitle>Service Details</CardTitle></CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-2">
                                    <Label>Service Name</Label>
                                    <Input
                                        placeholder="e.g. South Indian Cooking Team"
                                        value={name}
                                        onChange={e => setName(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Team Composition (Food Members)</Label>
                                    <Input
                                        placeholder="e.g. 2 Masters, 4 Helpers"
                                        value={foodMembers}
                                        onChange={e => setFoodMembers(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Service Charges (₹)</Label>
                                    <Input
                                        type="number"
                                        placeholder="0.00"
                                        value={amount}
                                        onChange={e => setAmount(e.target.value)}
                                        required
                                    />
                                </div>
                                <Button type="submit" className="w-full h-12" disabled={loading}>
                                    {loading ? <Loader2 className="animate-spin mr-2" /> : <Plus className="w-5 h-5 mr-2" />}
                                    Create Master Service
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
