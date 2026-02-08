'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import {
  Star,
  MessageSquare,
  Eye,
  EyeOff,
  ShieldCheck,
  Zap,
  Loader2,
  Clock,
  User,
  Quote,
  Activity,
  CheckCircle2,
  AlertCircle
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Review } from '@/lib/types'

export default function AdminReviews() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchReviews = async () => {
      setLoading(true)
      try {
        const storedReviews = localStorage.getItem('servicex-reviews')
        if (storedReviews) {
          setReviews(JSON.parse(storedReviews))
        }
      } catch (error) {
        console.error('Failed to fetch reviews', error)
      } finally {
        setTimeout(() => setLoading(false), 800)
      }
    }
    fetchReviews()
  }, [])

  const toggleReviewVisibility = (reviewId: string) => {
    const updatedReviews = reviews.map((r) =>
      r.id === reviewId ? { ...r, isHidden: !r.isHidden } : r
    )
    localStorage.setItem('servicex-reviews', JSON.stringify(updatedReviews))
    setReviews(updatedReviews)
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-6">
        <div className="relative">
          <Loader2 className="h-12 w-12 animate-spin text-blue-500/20" />
          <MessageSquare className="absolute inset-0 m-auto h-5 w-5 text-blue-500 animate-pulse" />
          <div className="absolute inset-0 blur-2xl bg-blue-500/10 rounded-full animate-pulse" />
        </div>
        <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Aggregating Sentiment Data</p>
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">

      {/* Sentiment Analytics */}
      <div className="grid md:grid-cols-3 gap-6">
        {[
          { label: 'Global Signals', value: reviews.length, icon: Activity, color: 'text-blue-500' },
          { label: 'Visibility Ratio', value: `${Math.round((reviews.filter(r => !r.isHidden).length / (reviews.length || 1)) * 100)}%`, icon: Eye, color: 'text-emerald-500' },
          { label: 'Protocol Status', value: 'OPTIMIZED', icon: ShieldCheck, color: 'text-purple-500' },
        ].map((stat, i) => (
          <div key={i} className="glass-card p-6 rounded-[30px] border-white/10 bg-white/[0.02] flex items-center justify-between group">
            <div className="space-y-1">
              <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.4em]">{stat.label}</p>
              <p className="text-2xl font-black text-white italic tracking-widest">{stat.value}</p>
            </div>
            <div className={cn("w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center transition-transform group-hover:scale-110", stat.color)}>
              <stat.icon className="w-6 h-6" />
            </div>
          </div>
        ))}
      </div>

      {/* Review Matrix */}
      <div className="grid gap-6">
        {reviews.length === 0 ? (
          <div className="glass-card p-20 rounded-[50px] border-white/5 bg-white/[0.01] text-center">
            <MessageSquare className="w-12 h-12 text-white/10 mx-auto mb-6" />
            <p className="text-[10px] font-black text-white/20 uppercase tracking-widest italic">No reputation signals detected in active sectors.</p>
          </div>
        ) : (
          reviews.map((review, i) => (
            <div
              key={review.id}
              className="glass-card group p-8 md:p-10 rounded-[50px] border-white/5 bg-white/[0.01] hover:bg-white/[0.03] hover:border-white/10 transition-all duration-700 relative overflow-hidden"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {/* Background Glyph */}
              <div className="absolute -right-10 -bottom-10 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity duration-700">
                <Quote className="w-64 h-64 text-white" />
              </div>

              <div className="flex flex-col md:flex-row gap-10 relative z-10">
                {/* Rating Logic */}
                <div className="flex flex-col items-center gap-4 bg-white/[0.02] border border-white/5 p-8 rounded-[35px] min-w-[140px]">
                  <div className="relative">
                    <Star className="w-12 h-12 text-blue-500 fill-blue-500/20" />
                    <span className="absolute inset-0 flex items-center justify-center text-lg font-black text-white italic">{review.rating}</span>
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <div key={s} className={cn("w-1.5 h-1.5 rounded-full shadow-lg", s <= review.rating ? "bg-blue-500 shadow-blue-500/50" : "bg-white/10")} />
                    ))}
                  </div>
                  <p className="text-[10px] font-black text-white/20 uppercase tracking-widest">Score</p>
                </div>

                <div className="flex-1 space-y-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <Quote className="w-6 h-6 text-white/10" />
                        <p className="text-xl font-bold text-white leading-relaxed italic uppercase tracking-tight">
                          {review.comment || 'NO_COMMENT_LOGGED'}
                        </p>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2 text-[10px] font-bold text-white/20 uppercase tracking-widest">
                          <Clock className="w-3.5 h-3.5 text-blue-500/40" /> {new Date(review.createdAt).toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-white/20 uppercase tracking-widest">
                          <Activity className="w-3.5 h-3.5 text-purple-500/40" /> SIGNAL_VERIFIED
                        </div>
                      </div>
                    </div>

                    <div className={cn(
                      "px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-[0.2em] border shadow-lg",
                      review.isHidden ? "bg-red-500/10 text-red-500 border-red-500/20" : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                    )}>
                      {review.isHidden ? 'RESTRICTED' : 'VISIBLE'}
                    </div>
                  </div>

                  <div className="flex gap-4 pt-6 border-t border-white/5">
                    <Button
                      onClick={() => toggleReviewVisibility(review.id)}
                      className={cn(
                        "h-14 px-8 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all duration-500",
                        review.isHidden
                          ? "bg-blue-600 hover:bg-blue-500 text-white shadow-2xl shadow-blue-500/20"
                          : "bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white border border-red-500/20"
                      )}
                    >
                      {review.isHidden ? <Eye className="w-4 h-4 mr-3" /> : <EyeOff className="w-4 h-4 mr-3" />}
                      {review.isHidden ? 'RESTORE_VISIBILITY' : 'EXCLUDE_FROM_STREAM'}
                    </Button>
                    <Button variant="ghost" className="h-14 px-6 rounded-2xl text-[10px] font-black uppercase tracking-widest text-white/25 hover:text-white hover:bg-white/5">
                      IDENTIFY_ORIGIN
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
