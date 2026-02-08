'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/auth-context'
import type { Review, Service } from '@/lib/types'
import {
  Star,
  MessageSquare,
  Eye,
  EyeOff,
  TrendingUp,
  Users,
  Calendar,
  Activity,
  Loader2,
  Quote,
  Sparkles,
  BarChart3,
  Search
} from 'lucide-react'
import { cn } from '@/lib/utils'

export default function CatererReviews() {
  const { user } = useAuth()
  const [reviews, setReviews] = useState<Review[]>([])
  const [services, setServices] = useState<Map<string, Service>>(new Map())
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return

    const fetchData = async () => {
      try {
        const allReviews = JSON.parse(localStorage.getItem('servicex-reviews') || '[]')
        const allServices = JSON.parse(localStorage.getItem('servicex-services') || '[]')
        const servicesMap = new Map(allServices.map((s: Service) => [s.id, s]))
        setServices(servicesMap)

        const catererServices = new Set(
          allServices
            .filter((s: Service) => s.catererId === user.id)
            .map((s: Service) => s.id)
        )

        const catererReviews = allReviews.filter((r: Review) => catererServices.has(r.serviceId))
        setReviews(catererReviews)
      } catch (error) {
        console.error('Failed to parse reputation data:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [user])

  const getServiceName = (serviceId: string) => {
    return services.get(serviceId)?.name || 'Unknown Asset'
  }

  const averageRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : "0.0"

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-6">
        <div className="relative">
          <Loader2 className="h-12 w-12 animate-spin text-emerald-500/20" />
          <BarChart3 className="absolute inset-0 m-auto h-5 w-5 text-emerald-500 animate-pulse" />
          <div className="absolute inset-0 blur-2xl bg-emerald-500/10 rounded-full animate-pulse" />
        </div>
        <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Aggregating Sentiment</p>
      </div>
    )
  }

  return (
    <div className="space-y-12">
      {/* Reputation Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in slide-in-from-top-8 duration-1000">
        <div className="glass-card p-8 rounded-[40px] border-white/10 bg-white/[0.02] relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
            <MessageSquare className="w-20 h-20 text-emerald-500" />
          </div>
          <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] mb-4">Total Feedback</p>
          <div className="flex items-end gap-2">
            <span className="text-4xl font-black text-white italic tracking-tighter">{reviews.length}</span>
            <span className="mb-2 text-[10px] font-black text-white/20 uppercase">Units</span>
          </div>
          <div className="mt-6 w-full h-1 bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 w-[60%] shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
          </div>
        </div>

        <div className="glass-card p-8 rounded-[40px] border-white/10 bg-white/[0.02] relative overflow-hidden group border-emerald-500/20 shadow-2xl">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
            <Star className="w-20 h-20 text-emerald-500" />
          </div>
          <p className="text-[10px] font-black text-emerald-500/40 uppercase tracking-[0.4em] mb-4">Average Rating</p>
          <div className="flex items-end gap-3">
            <span className="text-4xl font-black text-white italic tracking-tighter">{averageRating}</span>
            <div className="flex mb-2">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className={cn(
                    "w-3 h-3 mx-[1px]",
                    s <= Math.round(Number(averageRating)) ? "text-emerald-500 fill-emerald-500" : "text-white/10"
                  )}
                />
              ))}
            </div>
          </div>
          <div className="mt-6 w-full h-1 bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 w-full shadow-[0_0_10px_rgba(16,185,129,0.6)]" />
          </div>
        </div>

        <div className="glass-card p-8 rounded-[40px] border-white/10 bg-white/[0.02] relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
            <Users className="w-20 h-20 text-blue-500" />
          </div>
          <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] mb-4">Sentiment Scope</p>
          <div className="flex items-end gap-2">
            <span className="text-4xl font-black text-white italic tracking-tighter">98%</span>
            <span className="mb-2 text-[10px] font-black text-white/20 uppercase">Positive</span>
          </div>
          <div className="mt-6 w-full h-1 bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 w-[98%] shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
          </div>
        </div>
      </div>

      {/* Reviews List */}
      <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
        <div className="glass-card rounded-[50px] border-white/10 overflow-hidden shadow-2xl">
          <div className="p-10 border-b border-white/5 bg-white/[0.02] flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-6 h-1 bg-emerald-500 rounded-full" />
                <p className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.4em]">Sentiment Stream</p>
              </div>
              <h2 className="text-3xl font-black text-white italic uppercase tracking-tight">Public Feedback</h2>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative group">
                <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-white/20 group-focus-within:text-emerald-500 transition-colors" />
                </div>
                <input
                  type="text"
                  placeholder="SEARCH FEEDBACK..."
                  className="h-14 pl-14 pr-8 bg-white/5 border border-white/10 text-white rounded-[24px] focus:border-emerald-500/50 focus:ring-emerald-500/20 transition-all font-bold tracking-widest uppercase text-[10px] min-w-[280px]"
                />
              </div>
            </div>
          </div>

          <div className="p-10 space-y-8">
            {reviews.length === 0 ? (
              <div className="py-24 text-center">
                <Quote className="w-16 h-16 mx-auto mb-6 text-white/5" />
                <p className="text-[10px] font-black text-white/10 uppercase tracking-widest italic">Reputation registry empty. Awaiting deployment data.</p>
              </div>
            ) : (
              <div className="grid gap-6">
                {reviews.map((review, index) => (
                  <div
                    key={review.id}
                    className="glass-card p-8 rounded-[35px] border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all duration-500 group relative"
                  >
                    <div className="flex flex-col md:flex-row justify-between gap-6">
                      <div className="space-y-4 flex-1">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/5 group-hover:scale-110 transition-transform">
                            <Star className="w-4 h-4 text-emerald-500 fill-emerald-500" />
                          </div>
                          <div>
                            <h4 className="text-sm font-black text-white italic uppercase tracking-tight group-hover:text-emerald-500 transition-colors">{getServiceName(review.serviceId)}</h4>
                            <div className="flex mt-1">
                              {[1, 2, 3, 4, 5].map((s) => (
                                <Star
                                  key={s}
                                  className={cn(
                                    "w-2.5 h-2.5 mr-1",
                                    s <= review.rating ? "text-emerald-500 fill-emerald-500" : "text-white/5"
                                  )}
                                />
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="relative">
                          <Quote className="absolute -left-2 -top-2 w-8 h-8 text-white/5 pointer-events-none group-hover:text-emerald-500/10 transition-colors" />
                          <p className="text-sm text-white/40 font-medium italic leading-relaxed pl-6 relative z-10 group-hover:text-white/60 transition-colors">
                            "{review.comment}"
                          </p>
                        </div>

                        <div className="flex items-center gap-6 pt-4">
                          <div className="flex items-center gap-2 text-[9px] font-black text-white/20 uppercase tracking-[0.2em]">
                            <Calendar className="w-3.5 h-3.5" /> {new Date(review.createdAt).toLocaleDateString()}
                          </div>
                          <div className="flex items-center gap-2 text-[9px] font-black text-white/20 uppercase tracking-[0.2em]">
                            <Activity className="w-3.5 h-3.5" /> ID: {review.id.split('-')[0].toUpperCase()}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-row md:flex-col items-center justify-center gap-4 md:gap-6 bg-white/[0.02] p-6 rounded-[28px] border border-white/5">
                        <div className="text-center md:text-right">
                          <p className="text-[8px] font-black uppercase tracking-[0.4em] text-white/20 mb-1">Exposure</p>
                          <p className={cn(
                            "text-[10px] font-black uppercase tracking-widest italic leading-none",
                            review.isHidden ? "text-white/20" : "text-emerald-400"
                          )}>
                            {review.isHidden ? "HIDDEN" : "PUBLIC"}
                          </p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-white/5 border border-white/5 flex items-center justify-center transition-all hover:bg-emerald-500/10 group/btn">
                          {review.isHidden ? <EyeOff className="w-4 h-4 text-white/20" /> : <Eye className="w-4 h-4 text-emerald-500" />}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
