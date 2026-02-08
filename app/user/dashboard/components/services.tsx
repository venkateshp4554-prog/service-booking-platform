'use client'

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
import type { Service, Booking } from '@/lib/types'
import { toast } from 'sonner'

export default function UserServices() {
  const { user } = useAuth()
  const [services, setServices] = useState<Service[]>([])
  const [filterType, setFilterType] = useState('all')
  const [showBookingForm, setShowBookingForm] = useState<string | null>(null)
  const [bookingHeads, setBookingHeads] = useState<Record<string, string>>({})

  useEffect(() => {
    const allServices = JSON.parse(localStorage.getItem('servicex-services') || '[]')
    setServices(allServices.filter((s: Service) => s.isActive))
  }, [])

  const filteredServices = filterType === 'all'
    ? services
    : services.filter((s) => s.type === filterType)

  const handleBooking = (service: Service) => {
    if (!user || !bookingHeads[service.id]) return

    const heads = parseInt(bookingHeads[service.id])
    const totalAmount = (service.amountPerHead || 0) * heads || service.amount || 0

    const newBooking: Booking = {
      id: `booking-${Date.now()}`,
      serviceId: service.id,
      userId: user.id,
      catererId: service.catererId,
      status: 'pending',
      numberOfHeads: heads,
      totalAmount,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const allBookings = JSON.parse(localStorage.getItem('servicex-bookings') || '[]')
    allBookings.push(newBooking)
    localStorage.setItem('servicex-bookings', JSON.stringify(allBookings))

    // Create pending payment
    const newPayment = {
      id: `payment-${Date.now()}`,
      bookingId: newBooking.id,
      userId: user.id,
      catererId: service.catererId,
      amount: totalAmount,
      status: 'pending',
      transactionDate: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const allPayments = JSON.parse(localStorage.getItem('servicex-payments') || '[]')
    allPayments.push(newPayment)
    localStorage.setItem('servicex-payments', JSON.stringify(allPayments))

    toast.success('Booking request submitted!', {
      description: 'Waiting for caterer approval.'
    })
    setShowBookingForm(null)
    setBookingHeads({ ...bookingHeads, [service.id]: '' })
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Browse Services</CardTitle>
          <CardDescription>Discover available catering services</CardDescription>
        </CardHeader>
        <CardContent>
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Services</SelectItem>
              <SelectItem value="caterer">Caterer Services</SelectItem>
              <SelectItem value="master">Master Services</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      <div className="grid gap-4">
        {filteredServices.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <p className="text-muted-foreground text-center">No services available at the moment</p>
            </CardContent>
          </Card>
        ) : (
          filteredServices.map((service) => (
            <Card key={service.id}>
              <CardHeader className="flex flex-row items-start justify-between">
                <div className="flex-1">
                  <CardTitle>{service.name}</CardTitle>
                  <CardDescription>
                    {service.type === 'caterer' ? 'Caterer Service' : 'Master Service'}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Price</p>
                    <p className="font-semibold">
                      {service.amountPerHead ? `₹${service.amountPerHead}/person` : `₹${service.amount} (Fixed)`}
                    </p>
                  </div>
                  {service.waterBottles !== undefined && (
                    <div>
                      <p className="text-muted-foreground">Amenities</p>
                      <p className="text-sm">
                        {service.waterBottles && 'Water Bottles '}
                        {service.suppliers && 'Suppliers'}
                      </p>
                    </div>
                  )}
                </div>

                {showBookingForm === service.id ? (
                  <div className="border-t pt-4 space-y-4">
                    {service.amountPerHead && (
                      <div>
                        <label className="text-sm font-medium">Number of People</label>
                        <Input
                          type="number"
                          min="1"
                          value={bookingHeads[service.id] || ''}
                          onChange={(e) => setBookingHeads({ ...bookingHeads, [service.id]: e.target.value })}
                          placeholder="Enter number of people"
                        />
                        {bookingHeads[service.id] && (
                          <p className="text-sm text-muted-foreground mt-2">
                            Total: ₹{parseInt(bookingHeads[service.id]) * service.amountPerHead!}
                          </p>
                        )}
                      </div>
                    )}
                    <div className="flex gap-2">
                      <Button
                        className="flex-1"
                        onClick={() => handleBooking(service)}
                        disabled={!bookingHeads[service.id]}
                      >
                        Confirm Booking
                      </Button>
                      <Button
                        className="flex-1 bg-transparent"
                        variant="outline"
                        onClick={() => setShowBookingForm(null)}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <Button
                    className="w-full"
                    onClick={() => setShowBookingForm(service.id)}
                  >
                    Book Service
                  </Button>
                )}
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
