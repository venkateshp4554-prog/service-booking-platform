'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/auth-context'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import type { Review, Booking, Service } from '@/lib/types'
import { toast } from 'sonner'
import {
  Star,
  MessageSquare,
  Send,
  X,
  History,
  Sparkles,
  ChevronRight
} from 'lucide-react'
import { cn } from '@/lib/utils'

export default function UserReviews() {
  const { user } = useAuth()
  const [bookings, setBookings] = useState<Booking[]>([])
  const [reviews, setReviews] = useState<Review[]>([])
  const [services, setServices] = useState<Map<string, Service>>(new Map())
  const [showForm, setShowForm] = useState<string | null>(null)
  const [formData, setFormData] = useState<Record<string, { rating: string; comment: string }>>({})

  useEffect(() => {
    if (!user) return

    const allBookings = JSON.parse(localStorage.getItem('servicex-bookings') || '[]')
    const userBookings = allBookings.filter((b: Booking) => b.userId === user.id && b.status === 'approved')
    setBookings(userBookings)

    const allReviews = JSON.parse(localStorage.getItem('servicex-reviews') || '[]')
    const userReviews = allReviews.filter((r: Review) => r.userId === user.id)
    setReviews(userReviews)

    const allServices = JSON.parse(localStorage.getItem('servicex-services') || '[]')
    const servicesMap = new Map<string, Service>(allServices.map((s: Service) => [s.id, s]))
    setServices(servicesMap)
  }, [user])

  const handleSubmitReview = (bookingId: string) => {
    if (!user || !formData[bookingId] || !formData[bookingId].comment) return

    const booking = bookings.find((b) => b.id === bookingId)
    if (!booking) return

    const newReview: Review = {
      id: `review-${Date.now()}`,
      serviceId: booking.serviceId,
      bookingId,
      userId: user.id,
      rating: parseInt(formData[bookingId].rating),
      comment: formData[bookingId].comment,
      isHidden: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const allReviews = JSON.parse(localStorage.getItem('servicex-reviews') || '[]')
    allReviews.push(newReview)
    localStorage.setItem('servicex-reviews', JSON.stringify(allReviews))

    setReviews([...reviews, newReview])
    setShowForm(null)
    setFormData({ ...formData, [bookingId]: { rating: '', comment: '' } })
    toast.success('Feedback Broadcasted Successfully')
  }

  const getServiceName = (serviceId: string) => {
    return services.get(serviceId)?.name || 'Unknown Operation'
  }

  const getReviewForBooking = (bookingId: string) => {
    return reviews.find((r) => r.bookingId === bookingId)
  }

  return (
    <div className="space-y-10">
      <div className="glass-card p-10 rounded-[40px] border-white/10 relative overflow-hidden animate-in fade-in slide-in-from-top-8 duration-700">
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-amber-500/10 rounded-full blur-[100px]" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-black text-white italic uppercase tracking-tight">Feedback <span className="text-amber-500">Submission</span></h2>
            <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">Archiving your culinary experiences</p>
          </div>
          <div className="flex -space-x-3">
            {[1, 2, 3, 4, 5].map(i => (
              <Star key={i} className="w-6 h-6 text-amber-500 fill-amber-500/20" />
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">
        {bookings.length === 0 ? (
          <div className="glass-card p-20 rounded-[40px] border-white/5 bg-white/[0.01] text-center">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 border border-white/5 opacity-20">
              <History className="w-8 h-8 text-white" />
            </div>
            <p className="text-white/30 text-[10px] font-black uppercase tracking-widest italic">
              No approved operational records detected. complete a deployment to provide feedback.
            </p>
          </div>
        ) : (
          bookings.map((booking) => {
            const existingReview = getReviewForBooking(booking.id)

            return (
              <div key={booking.id} className="glass-card rounded-[40px] border-white/10 overflow-hidden group">
                <div className="p-8 md:p-10 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white/[0.02] group-hover:bg-white/[0.04] transition-colors">
                  <div className="flex items-center gap-6">
                    <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center border border-white/5 shadow-xl">
                      <Sparkles className="w-6 h-6 text-amber-500" />
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-[9px] font-black text-white/20 uppercase tracking-widest">Operational Service</p>
                      <h3 className="text-xl font-black text-white italic uppercase tracking-tight group-hover:text-amber-500 transition-colors">{getServiceName(booking.serviceId)}</h3>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] font-black text-white/20 uppercase tracking-widest">Mission Date</p>
                    <p className="text-[11px] font-bold text-white uppercase tracking-widest">{new Date(booking.date).toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="p-8 md:p-10">
                  {existingReview ? (
                    <div className="p-8 rounded-3xl bg-amber-500/[0.03] border border-amber-500/10 relative">
                      <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-2">
                          <MessageSquare className="w-4 h-4 text-amber-500" />
                          <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Logged Feedback</span>
                        </div>
                        <div className="flex gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={cn(
                                "w-4 h-4",
                                i < existingReview.rating ? "text-amber-500 fill-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]" : "text-white/10"
                              )}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm font-medium text-white/80 italic leading-relaxed">"{existingReview.comment}"</p>
                      <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between">
                        <p className="text-[9px] font-black text-white/20 uppercase tracking-widest">{new Date(existingReview.createdAt).toLocaleDateString()}</p>
                        <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
                          <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                        </div>
                      </div>
                    </div>
                  ) : showForm === booking.id ? (
                    <div className="space-y-8 animate-in slide-in-from-top-4 duration-500">
                      <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-3">
                          <label className="text-[10px] font-black text-white/30 uppercase tracking-widest">Performance Rating</label>
                          <div className="flex gap-4 items-center bg-white/5 p-4 rounded-2xl border border-white/5 h-14">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                onClick={() => setFormData({
                                  ...formData,
                                  [booking.id]: { ...formData[booking.id], rating: star.toString() }
                                })}
                                className="group relative"
                              >
                                <Star
                                  className={cn(
                                    "w-6 h-6 transition-all duration-300",
                                    parseInt(formData[booking.id]?.rating || '0') >= star
                                      ? "text-amber-500 fill-amber-500 scale-110 drop-shadow-[0_0_8px_rgba(245,158,11,0.4)]"
                                      : "text-white/20 hover:text-white/40 group-hover:scale-110"
                                  )}
                                />
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-3">
                          <label className="text-[10px] font-black text-white/30 uppercase tracking-widest">Archive Details</label>
                          <Textarea
                            value={formData[booking.id]?.comment || ''}
                            onChange={(e) => setFormData({
                              ...formData,
                              [booking.id]: { ...formData[booking.id], comment: e.target.value }
                            })}
                            placeholder="Type your transmission here..."
                            className="min-h-[56px] bg-white/5 border-white/5 rounded-2xl text-white font-medium px-6 py-4 focus:border-amber-500/50 transition-all resize-none"
                          />
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <Button
                          onClick={() => handleSubmitReview(booking.id)}
                          disabled={!formData[booking.id] || !formData[booking.id].rating || !formData[booking.id].comment}
                          className="flex-1 h-16 bg-amber-600 hover:bg-amber-500 text-white rounded-3xl text-[11px] font-black uppercase tracking-[0.3em] shadow-lg shadow-amber-600/20 disabled:opacity-20 transition-all"
                        >
                          <Send className="w-4 h-4 mr-3" /> Transmit Signal
                        </Button>
                        <Button
                          variant="ghost"
                          onClick={() => setShowForm(null)}
                          className="h-16 px-10 bg-white/5 hover:bg-white/10 text-white rounded-3xl text-[10px] font-black uppercase tracking-widest border border-white/5"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <Button
                      onClick={() => setShowForm(booking.id)}
                      className="w-full h-16 bg-white/5 hover:bg-white/10 text-white rounded-3xl text-[10px] font-black uppercase tracking-[0.4em] border border-white/5 group"
                    >
                      Initialize Feedback Matrix <ChevronRight className="w-4 h-4 ml-3 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  )}
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
