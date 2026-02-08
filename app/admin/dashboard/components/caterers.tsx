'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { api } from '@/lib/api'
import { toast } from 'sonner'
import {
  Store,
  ChefHat,
  ShieldCheck,
  ShieldAlert,
  Power,
  Zap,
  Loader2,
  Search,
  MessageSquare,
  Mail,
  Phone,
  LayoutGrid,
  List,
  CheckCircle2,
  XCircle,
  ExternalLink
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface AdminCaterer {
  id: string
  fullName: string
  username: string
  email: string
  mobileNumber: string
  role: string
  isActive: boolean
}

export default function AdminCaterers() {
  const [caterers, setCaterers] = useState<AdminCaterer[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    fetchCaterers()
  }, [])

  const fetchCaterers = async () => {
    try {
      const data = await api.admin.getUsers()
      setCaterers(data.filter((u: any) => u.role === 'caterer'))
    } catch (error) {
      console.error('Failed to fetch caterers', error)
      toast.error('Merchant registry fetch failed')
    } finally {
      setLoading(false)
    }
  }

  const toggleCatererStatus = async (catererId: string, currentStatus: boolean) => {
    try {
      await api.admin.updateUserStatus(catererId, !currentStatus)
      setCaterers(caterers.map(c => c.id === catererId ? { ...c, isActive: !currentStatus } : c))
      toast.success(`Merchant status updated: ${!currentStatus ? 'AUTHORIZED' : 'RESTRICTED'}`)
    } catch (error) {
      toast.error('Merchant status override failed')
    }
  }

  const filteredCaterers = caterers.filter(c =>
    c.fullName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.username?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-6">
        <div className="relative">
          <Loader2 className="h-12 w-12 animate-spin text-blue-500/20" />
          <Store className="absolute inset-0 m-auto h-5 w-5 text-blue-500 animate-pulse" />
          <div className="absolute inset-0 blur-2xl bg-blue-500/10 rounded-full animate-pulse" />
        </div>
        <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Decoding Merchant Registry</p>
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">

      {/* Registry Controls */}
      <div className="glass-card p-6 rounded-[30px] border-white/10 bg-white/[0.02] flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="relative flex-1 max-w-md w-full group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-blue-500 transition-colors" />
          <input
            type="text"
            placeholder="SEARCH MERCHANT REGISTRY..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-14 w-full pl-14 pr-8 bg-white/5 border border-white/10 text-white rounded-2xl focus:border-blue-500/50 transition-all font-bold tracking-widest uppercase text-[10px]"
          />
        </div>
        <div className="flex items-center gap-6 px-4">
          <div className="text-right">
            <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.4em] mb-1">Active Merchants</p>
            <p className="text-sm font-black text-white italic tracking-widest">{caterers.length}</p>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="text-right">
            <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.4em] mb-1">Approval Protocol</p>
            <p className="text-sm font-black text-blue-500 italic tracking-widest">ENFORCED</p>
          </div>
        </div>
      </div>

      {/* Merchant Matrix */}
      <div className="grid lg:grid-cols-2 gap-8">
        {filteredCaterers.length === 0 ? (
          <div className="lg:col-span-2 glass-card p-20 rounded-[50px] border-white/5 bg-white/[0.01] text-center">
            <Store className="w-12 h-12 text-white/10 mx-auto mb-6" />
            <p className="text-[10px] font-black text-white/20 uppercase tracking-widest italic">No matching merchants detected in active sectors.</p>
          </div>
        ) : (
          filteredCaterers.map((caterer, i) => (
            <div
              key={caterer.id}
              className="glass-card group p-10 rounded-[50px] border-white/5 bg-white/[0.01] hover:bg-white/[0.03] hover:border-white/10 transition-all duration-700 relative overflow-hidden"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {/* Background Glyph */}
              <div className="absolute -right-10 -bottom-10 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-700">
                <ChefHat className="w-64 h-64 text-white" />
              </div>

              <div className="space-y-8 relative z-10">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-6">
                    <div className="w-20 h-20 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center text-white/20 group-hover:text-blue-500 group-hover:border-blue-500/30 transition-all duration-700 relative overflow-hidden">
                      <Store className="w-8 h-8" />
                      <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter">
                          {caterer.fullName || 'UNREGISTERED_MERCHANT'}
                        </h3>
                        <CheckCircle2 className={cn("w-4 h-4", caterer.isActive ? "text-blue-500" : "text-white/10")} />
                      </div>
                      <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] italic">Merchant ID: {caterer.id.split('-')[0]}</p>
                    </div>
                  </div>
                  <div className={cn(
                    "px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-[0.2em] border",
                    caterer.isActive ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-red-500/10 text-red-400 border-red-500/20"
                  )}>
                    {caterer.isActive ? 'AUTHORIZED' : 'BLOCKADED'}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8 py-8 border-y border-white/5">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-[10px] font-bold text-white/40 uppercase tracking-widest">
                      <Mail className="w-3.5 h-3.5 text-blue-500/40" /> {caterer.email}
                    </div>
                    <div className="flex items-center gap-3 text-[10px] font-bold text-white/40 uppercase tracking-widest">
                      <Phone className="w-3.5 h-3.5 text-emerald-500/40" /> {caterer.mobileNumber}
                    </div>
                  </div>
                  <div className="space-y-4 text-right flex flex-col items-end">
                    <div className="flex items-center gap-2 text-[10px] font-bold text-white/40 uppercase tracking-widest italic uppercase">
                      Registry Status: <span className={caterer.isActive ? "text-white" : "text-red-500"}>{caterer.isActive ? "VERIFIED" : "PENDING"}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[8px] font-black text-blue-500 uppercase tracking-widest">
                      View Profile <ExternalLink className="w-3 h-3" />
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button
                    onClick={() => toggleCatererStatus(caterer.id, caterer.isActive)}
                    className={cn(
                      "flex-1 h-16 rounded-[24px] text-[10px] font-black uppercase tracking-widest shadow-2xl transition-all duration-700",
                      caterer.isActive
                        ? "bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white border border-red-500/20"
                        : "bg-emerald-600 hover:bg-emerald-500 text-white"
                    )}
                  >
                    {caterer.isActive ? <ShieldAlert className="w-4 h-4 mr-3" /> : <ShieldCheck className="w-4 h-4 mr-3" />}
                    {caterer.isActive ? 'REVOKE_AUTHORIZATION' : 'GRANT_PLATFORM_ACCESS'}
                  </Button>
                  <Button className="w-20 h-16 rounded-[24px] bg-white/5 border border-white/10 hover:bg-white/10 text-white/60 hover:text-white transition-all">
                    <MessageSquare className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
