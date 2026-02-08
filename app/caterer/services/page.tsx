'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Header } from '@/components/header'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Trash, Edit, Loader2 } from 'lucide-react'
import type { Service } from '@/lib/types'
import { toast } from 'sonner'
import { useAuth } from '@/contexts/auth-context'
import { CATERER_MENU_ITEMS } from '@/lib/caterer-menu'
import { api } from '@/lib/api'

export default function CatererServicesPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const data = await api.services.getAll()
        setServices(data.filter((s: Service) => s.catererId === user?.id))
      } catch (error) {
        console.error('Failed to fetch services:', error)
      } finally {
        setLoading(false)
      }
    }

    if (user) {
      fetchServices()
    }
  }, [user])

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this service?')) {
      try {
        await api.services.delete(id)
        setServices(services.filter(s => s.id !== id))
        setServices(services.filter(s => s.id !== id))
        toast.success('Service deleted successfully')
      } catch (error: any) {
        toast.error(`Delete failed: ${error.message}`)
      }
    }
  }

  const handleEdit = (id: string) => {
    router.push(`/caterer/services/edit/${id}`)
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header items={CATERER_MENU_ITEMS} baseHref="/caterer/dashboard" />
      <div className="flex-1 overflow-auto bg-gradient-to-b from-emerald-500/5 to-background">
        <div className="p-8 max-w-7xl mx-auto">
          <div className="mb-12 flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">My Services</h1>
              <p className="text-muted-foreground">Manage and list your catering services</p>
              <div className="h-1 w-20 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full mt-4" />
            </div>
            <Button onClick={() => router.push('/caterer/services/add')}>+ Add New Service</Button>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {services.length === 0 ? (
                <div className="col-span-full text-center py-12 text-muted-foreground">
                  No services found. Add one to get started!
                </div>
              ) : (
                services.map((service) => (
                  <Card key={service.id} className="relative overflow-hidden group">
                    <div className={`absolute top-0 left-0 w-1 h-full ${service.type === 'caterer' ? 'bg-emerald-500' : 'bg-blue-500'}`} />
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <Badge variant="outline" className="mb-2 uppercase text-xs tracking-wider">
                            {service.type === 'caterer' ? 'Caterers' : 'Masters'}
                          </Badge>
                          <CardTitle>{service.name}</CardTitle>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4 text-sm">
                        {service.type === 'caterer' ? (
                          <>
                            <div className="flex justify-between border-b pb-2">
                              <span className="text-muted-foreground">Amount:</span>
                              <span className="font-semibold">₹{service.amount}</span>
                            </div>
                            {service.items && service.items.length > 0 && (
                              <div>
                                <span className="text-muted-foreground block mb-1">Items:</span>
                                <div className="flex flex-wrap gap-1">
                                  {service.items.map((item, idx) => (
                                    <Badge key={idx} variant="secondary" className="text-xs">{item}</Badge>
                                  ))}
                                </div>
                              </div>
                            )}
                            <div className="flex gap-4 pt-2">
                              {service.waterBottles && <Badge variant="outline" className="bg-blue-50/50 text-blue-700 border-blue-200">💧 Water Bottles</Badge>}
                              {service.suppliers && <Badge variant="outline" className="bg-purple-50/50 text-purple-700 border-purple-200">🚚 Suppliers</Badge>}
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="flex justify-between border-b pb-2">
                              <span className="text-muted-foreground">Total Amount:</span>
                              <span className="font-semibold">₹{service.amount}</span>
                            </div>
                            <div>
                              <span className="text-muted-foreground block mb-1">Food Members:</span>
                              <p className="font-medium">{service.foodMembers}</p>
                            </div>
                          </>
                        )}
                      </div>

                      <div className="mt-6 flex gap-3 pt-4 border-t">
                        <Button variant="outline" size="sm" className="flex-1" onClick={() => handleEdit(service.id)}>
                          <Edit className="w-4 h-4 mr-2" /> Edit
                        </Button>
                        <Button variant="destructive" size="sm" className="flex-1" onClick={() => handleDelete(service.id)}>
                          <Trash className="w-4 h-4 mr-2" /> Delete
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
