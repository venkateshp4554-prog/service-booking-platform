'use client'

import { useState, useEffect } from 'react'
import { Header } from '@/components/header'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Search, Star, Clock, Users, Loader2 } from 'lucide-react'
import type { Service, Booking } from '@/lib/types'
import { USER_MENU_ITEMS } from '@/lib/user-menu'
import { useAuth } from '@/contexts/auth-context'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { api } from '@/lib/api'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'

export default function UserServicesPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [services, setServices] = useState<Service[]>([])
  const [caterers, setCaterers] = useState<any[]>([])
  const [bookings, setBookings] = useState<Booking[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [servicesData, bookingsData, caterersData] = await Promise.all([
          api.services.getAll(),
          api.bookings.getAll(),
          api.caterers.getAll()
        ])
        setServices(servicesData)
        setBookings(bookingsData)
        setCaterers(caterersData)
      } catch (error) {
        console.error('Failed to fetch data:', error)
      } finally {
        setLoading(false)
      }
    }

    if (user) {
      fetchData()
    }
  }, [user])

  const filteredServices = services.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (service.items && service.items.some(item => item.toLowerCase().includes(searchTerm.toLowerCase())))

    return matchesSearch && service.type === 'master'
  })

  const filteredCaterers = caterers.filter(cat =>
    cat.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cat.address?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getBookingStatus = (serviceId: string) => {
    const booking = bookings.find(b => b.serviceId === serviceId && (b.status === 'pending' || b.status === 'approved'))
    return booking ? booking.status : null
  }

  const [bookingDetails, setBookingDetails] = useState({
    plates: 1,
    orderTime: '12:00',
    date: new Date().toISOString().split('T')[0]
  })
  const [selectedService, setSelectedService] = useState<Service | null>(null)

  const handleBookClick = (service: Service) => {
    if (!user) {
      toast.error('Please login to book a service')
      return
    }
    setSelectedService(service)
  }

  const confirmBooking = async () => {
    if (!selectedService) return

    setLoading(true)
    try {
      const newBooking = await api.bookings.create({
        serviceId: selectedService.id,
        catererId: selectedService.catererId,
        amount: (selectedService.amountPerHead || selectedService.amount || 0) * (selectedService.serviceCategory === 'item' ? bookingDetails.plates : 1),
        date: bookingDetails.date,
        plates: bookingDetails.plates,
        orderTime: bookingDetails.orderTime
      })

      setBookings([...bookings, newBooking])
      toast.success('Booking request sent successfully!', {
        description: 'Waiting for caterer approval.'
      })
      setSelectedService(null)
    } catch (error: any) {
      toast.error(`Booking failed: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col min-h-screen relative overflow-x-hidden">
      <Header items={USER_MENU_ITEMS} baseHref="/user/dashboard" />

      {/* Background Image with Overlay */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-black/80 backdrop-blur-[2px]" />
      </div>

      <main className="relative z-10 flex-1 pt-24 pb-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10 animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-1 bg-blue-500 rounded-full" />
                  <span className="text-[11px] font-black uppercase tracking-[0.3em] text-blue-400">Culinary Discovery</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter italic uppercase leading-tight">
                  Premium <span className="text-blue-500">Caterer</span> Gallery
                </h1>
                <p className="text-white/40 text-base mt-4 max-w-2xl font-medium leading-relaxed">
                  Connect with elite culinary masters and professional catering teams. Excellence is just one booking away.
                </p>
              </div>

              <div className="w-full md:w-96">
                <div className="relative group">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40 group-focus-within:text-blue-500 transition-colors" />
                  <Input
                    type="search"
                    placeholder="Search master or location..."
                    className="glass-input pl-14 h-16 text-[12px] font-bold uppercase tracking-widest text-white placeholder:text-white/20 rounded-[24px] transition-all"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            {loading ? (
              <div className="col-span-full flex items-center justify-center py-20">
                <div className="relative">
                  <Loader2 className="h-12 w-12 animate-spin text-blue-500" />
                  <div className="absolute inset-0 blur-xl bg-blue-500/20 rounded-full animate-pulse" />
                </div>
              </div>
            ) : filteredCaterers.length > 0 || filteredServices.length > 0 ? (
              <>
                {/* Master Caterer Cards */}
                {filteredCaterers.map((cat) => (
                  <div
                    key={cat.id}
                    className="glass-card p-6 rounded-[32px] group hover:border-blue-500/30 transition-all duration-500 cursor-pointer flex flex-col relative overflow-hidden"
                    onClick={() => router.push(`/user/caterers/${cat.id}`)}
                  >
                    <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:scale-110 transition-transform">
                      <Star className="w-20 h-20 text-white fill-current" />
                    </div>

                    <div className="mb-6">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-blue-400">Elite Partner</span>
                      </div>
                      <h3 className="text-3xl font-black text-white italic uppercase tracking-tight group-hover:text-blue-500 transition-colors">
                        {cat.fullName}
                      </h3>
                      <p className="text-[11px] text-white/30 font-bold uppercase tracking-widest mt-1.5">Certified Professional</p>
                    </div>

                    <div className="flex-1 space-y-4 mb-8">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-lg">📍</div>
                        <p className="text-[12px] text-white/60 font-medium leading-relaxed mt-1">
                          {cat.address || 'Global Service Availability'}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-lg">📞</div>
                        <p className="text-[12px] text-white/60 font-medium">
                          {cat.mobileNumber || 'Encrypted Line'}
                        </p>
                      </div>
                    </div>

                    <Button className="w-full h-14 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] shadow-lg shadow-blue-600/20 transition-all">
                      Secure Booking Slots
                    </Button>
                  </div>
                ))}

                {/* Master Service Cards */}
                {filteredServices.map((service) => {
                  const status = getBookingStatus(service.id)
                  return (
                    <div
                      key={service.id}
                      className="glass-card p-6 rounded-[32px] group hover:border-emerald-500/30 transition-all duration-500 flex flex-col relative overflow-hidden"
                    >
                      <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:scale-110 transition-transform">
                        <Users className="w-20 h-20 text-white fill-current" />
                      </div>

                      <div className="mb-6">
                        <div className="flex items-center gap-2 mb-4">
                          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                          <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Master Service</span>
                        </div>
                        <h3 className="text-3xl font-black text-white italic uppercase tracking-tight group-hover:text-emerald-500 transition-colors">
                          {service.name}
                        </h3>
                        <p className="text-[11px] text-white/30 font-bold uppercase tracking-widest mt-1.5">ID: {service.id.slice(0, 8)}</p>
                      </div>

                      <div className="flex-1 space-y-4 mb-8">
                        <div className="glass-card p-5 rounded-2xl bg-white/[0.02] border-white/5">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-white/40 uppercase tracking-widest">Base Rate</span>
                            <span className="text-3xl font-black text-white italic">₹{service.amount}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 px-4">
                          <Users className="w-5 h-5 text-emerald-500" />
                          <span className="text-[12px] text-white/60 font-medium">Squad: <span className="text-white">{service.foodMembers} Culinary Experts</span></span>
                        </div>
                      </div>

                      <Button
                        className={cn(
                          "w-full h-14 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] transition-all",
                          status === 'approved'
                            ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 cursor-default"
                            : status === 'pending'
                              ? "bg-amber-500/10 text-amber-500 border border-amber-500/20 cursor-default"
                              : "bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20"
                        )}
                        onClick={() => !status && handleBookClick(service)}
                        disabled={!!status}
                      >
                        {status === 'pending' ? 'Verification Sent' : status === 'approved' ? 'Slot Secured' : 'Book Master Now'}
                      </Button>
                    </div>
                  )
                })}
              </>
            ) : (
              <div className="col-span-full text-center py-20 px-8 glass-card rounded-[32px] border-white/5">
                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="w-8 h-8 text-white/20" />
                </div>
                <h3 className="text-xl font-black text-white uppercase italic tracking-tighter mb-2">No Matches Found</h3>
                <p className="text-white/30 font-bold text-xs uppercase tracking-widest">The culinary world is vast. Refine your discovery parameters.</p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Booking Modal Redesign */}
      <Dialog open={!!selectedService} onOpenChange={(open) => !open && setSelectedService(null)}>
        <DialogContent className="glass-card border-white/10 p-0 overflow-hidden rounded-[40px] max-w-lg">
          <div className="p-8">
            <DialogHeader className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-600/20 rounded-xl flex items-center justify-center">
                  <Clock className="text-blue-500 w-5 h-5" />
                </div>
                <DialogTitle className="text-2xl font-black text-white italic uppercase tracking-tight leading-none pt-1">
                  Secure <span className="text-blue-500">Service</span>
                </DialogTitle>
              </div>
              <DialogDescription className="text-white/40 text-[11px] font-bold uppercase tracking-widest leading-relaxed">
                You are initiating a high-priority booking for <span className="text-white/80">{selectedService?.name}</span>. Please define your event horizon.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="date" className="text-[10px] font-black text-white uppercase tracking-widest ml-1">Engagement Date</Label>
                <Input
                  id="date"
                  type="date"
                  className="glass-input h-14 rounded-2xl border-white/5 text-white placeholder:text-white/20 px-5"
                  value={bookingDetails.date}
                  onChange={(e) => setBookingDetails({ ...bookingDetails, date: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="plates" className="text-[10px] font-black text-white uppercase tracking-widest ml-1">Volume (Plates)</Label>
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/20" />
                    <Input
                      id="plates"
                      type="number"
                      min="1"
                      className="glass-input h-14 pl-12 rounded-2xl border-white/5 text-white"
                      value={bookingDetails.plates}
                      onChange={(e) => setBookingDetails({ ...bookingDetails, plates: parseInt(e.target.value) })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="time" className="text-[10px] font-black text-white uppercase tracking-widest ml-1">Activation Time</Label>
                  <div className="relative">
                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/20" />
                    <Input
                      id="time"
                      type="time"
                      className="glass-input h-14 pl-12 rounded-2xl border-white/5 text-white"
                      value={bookingDetails.orderTime}
                      onChange={(e) => setBookingDetails({ ...bookingDetails, orderTime: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="glass-card p-6 rounded-[24px] border-blue-500/10 bg-blue-500/[0.03]">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-black text-white/40 uppercase tracking-widest">Total Investment</span>
                  <div className="text-right">
                    <span className="text-2xl font-black text-white italic">
                      ₹{((selectedService?.amountPerHead || selectedService?.amount || 0) * (selectedService?.type === 'caterer' ? bookingDetails.plates : 1)).toLocaleString()}
                    </span>
                    {selectedService?.type === 'caterer' && (
                      <p className="text-[9px] text-white/20 font-bold uppercase tracking-widest">₹{selectedService.amountPerHead || selectedService.amount} / Plate</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-white/5 border-t border-white/5 flex gap-3">
            <Button
              variant="ghost"
              onClick={() => setSelectedService(null)}
              className="flex-1 h-14 rounded-2xl text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white hover:bg-white/5"
            >
              Abort
            </Button>
            <Button
              onClick={confirmBooking}
              disabled={loading}
              className="flex-[2] h-14 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-blue-600/20"
            >
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Execute Booking'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
