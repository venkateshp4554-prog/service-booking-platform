'use client'

import React from "react"

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/auth-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { Service } from '@/lib/types'

export default function CatererServices() {
  const { user } = useAuth()
  const [services, setServices] = useState<Service[]>([])
  const [showForm, setShowForm] = useState(false)
  const [serviceType, setServiceType] = useState('caterer')
  const [formData, setFormData] = useState({
    name: '',
    amountPerHead: '',
    waterBottles: false,
    suppliers: false,
    amount: '',
  })

  useEffect(() => {
    const storedServices = localStorage.getItem('servicex-services')
    if (storedServices && user) {
      setServices(
        JSON.parse(storedServices).filter((s: Service) => s.catererId === user.id)
      )
    }
  }, [user])

  const handleAddService = (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return

    const newService: Service = {
      id: `service-${Date.now()}`,
      catererId: user.id,
      name: formData.name,
      type: serviceType as 'caterer' | 'master',
      amountPerHead: serviceType === 'caterer' ? parseFloat(formData.amountPerHead) : undefined,
      waterBottles: serviceType === 'caterer' ? formData.waterBottles : undefined,
      suppliers: serviceType === 'caterer' ? formData.suppliers : undefined,
      amount: serviceType === 'master' ? parseFloat(formData.amount) : undefined,
      foodMembers: [],
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const allServices = JSON.parse(localStorage.getItem('servicex-services') || '[]')
    allServices.push(newService)
    localStorage.setItem('servicex-services', JSON.stringify(allServices))

    setServices([...services, newService])
    setShowForm(false)
    setFormData({ name: '', amountPerHead: '', waterBottles: false, suppliers: false, amount: '' })
  }

  const deleteService = (serviceId: string) => {
    const allServices = JSON.parse(localStorage.getItem('servicex-services') || '[]')
    const updated = allServices.filter((s: Service) => s.id !== serviceId)
    localStorage.setItem('servicex-services', JSON.stringify(updated))
    setServices(services.filter((s) => s.id !== serviceId))
  }

  const toggleService = (serviceId: string) => {
    const allServices = JSON.parse(localStorage.getItem('servicex-services') || '[]')
    const updated = allServices.map((s: Service) =>
      s.id === serviceId ? { ...s, isActive: !s.isActive } : s
    )
    localStorage.setItem('servicex-services', JSON.stringify(updated))
    setServices(services.map((s) => s.id === serviceId ? { ...s, isActive: !s.isActive } : s))
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Your Services</CardTitle>
            <CardDescription>Create and manage your catering services</CardDescription>
          </div>
          <Button onClick={() => setShowForm(!showForm)}>
            {showForm ? 'Cancel' : '+ Add Service'}
          </Button>
        </CardHeader>
      </Card>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>Add New Service</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAddService} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Service Type</label>
                <Select value={serviceType} onValueChange={setServiceType}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="caterer">Caterer Service</SelectItem>
                    <SelectItem value="master">Master Service</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Service Name</label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Buffet Lunch"
                  required
                />
              </div>

              {serviceType === 'caterer' ? (
                <>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Amount Per Head (₹)</label>
                    <Input
                      type="number"
                      value={formData.amountPerHead}
                      onChange={(e) => setFormData({ ...formData, amountPerHead: e.target.value })}
                      placeholder="500"
                      required
                    />
                  </div>
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.waterBottles}
                        onChange={(e) => setFormData({ ...formData, waterBottles: e.target.checked })}
                      />
                      <span className="text-sm">Include Water Bottles</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.suppliers}
                        onChange={(e) => setFormData({ ...formData, suppliers: e.target.checked })}
                      />
                      <span className="text-sm">Include Suppliers</span>
                    </label>
                  </div>
                </>
              ) : (
                <div className="space-y-2">
                  <label className="text-sm font-medium">Total Amount (₹)</label>
                  <Input
                    type="number"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    placeholder="5000"
                    required
                  />
                </div>
              )}

              <Button type="submit" className="w-full">Add Service</Button>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4">
        {services.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <p className="text-muted-foreground text-center">No services yet. Create your first service!</p>
            </CardContent>
          </Card>
        ) : (
          services.map((service) => (
            <Card key={service.id}>
              <CardHeader className="flex flex-row items-start justify-between">
                <div>
                  <CardTitle>{service.name}</CardTitle>
                  <CardDescription>
                    Type: {service.type === 'caterer' ? 'Caterer Service' : 'Master Service'}
                  </CardDescription>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  service.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {service.isActive ? 'Active' : 'Inactive'}
                </span>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Price</p>
                    <p className="font-semibold">
                      {service.amountPerHead ? `₹${service.amountPerHead}/head` : `₹${service.amount}`}
                    </p>
                  </div>
                  {service.waterBottles !== undefined && (
                    <div>
                      <p className="text-muted-foreground">Water Bottles</p>
                      <p className="font-semibold">{service.waterBottles ? 'Yes' : 'No'}</p>
                    </div>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant={service.isActive ? 'destructive' : 'default'}
                    onClick={() => toggleService(service.id)}
                  >
                    {service.isActive ? 'Deactivate' : 'Activate'}
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => deleteService(service.id)}
                  >
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
