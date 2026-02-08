'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import {
  Package,
  Tag,
  IndianRupee,
  ShieldCheck,
  ShieldX,
  Trash2,
  Zap,
  Loader2,
  Search,
  ExternalLink,
  ChevronRight,
  Filter,
  LayoutGrid,
  List,
  CheckCircle2,
  XCircle,
  AlertTriangle
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Service } from '@/lib/types'

export default function AdminServices() {
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    fetchServices()
  }, [])

  const fetchServices = async () => {
    setLoading(true)
    try {
      const storedServices = localStorage.getItem('servicex-services')
      if (storedServices) {
        setServices(JSON.parse(storedServices))
      }
    } catch (error) {
      console.error('Failed to fetch services', error)
    } finally {
      setTimeout(() => setLoading(false), 800)
    }
  }

  const toggleService = (serviceId: string) => {
    const updatedServices = services.map((s) =>
      s.id === serviceId ? { ...s, isActive: !s.isActive } : s
    )
    localStorage.setItem('servicex-services', JSON.stringify(updatedServices))
    setServices(updatedServices)
  }

  const deleteService = (serviceId: string) => {
    if (confirm('Execute final deletion protocol for this service?')) {
      const updatedServices = services.filter((s) => s.id !== serviceId)
      localStorage.setItem('servicex-services', JSON.stringify(updatedServices))
      setServices(updatedServices)
    }
  }

  const filteredServices = services.filter(s =>
    s.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.type?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-6">
        <div className="relative">
          <Loader2 className="h-12 w-12 animate-spin text-blue-500/20" />
          <Package className="absolute inset-0 m-auto h-5 w-5 text-blue-500 animate-pulse" />
          <div className="absolute inset-0 blur-2xl bg-blue-500/10 rounded-full animate-pulse" />
        </div>
        <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Optimizing Resource Stream</p>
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
            placeholder="FILTER LOGISTIC DATASOURCE..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-14 w-full pl-14 pr-8 bg-white/5 border border-white/10 text-white rounded-2xl focus:border-blue-500/50 transition-all font-bold tracking-widest uppercase text-[10px]"
          />
        </div>
        <div className="flex items-center gap-6 px-4">
          <div className="text-right">
            <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.4em] mb-1">Catalog Units</p>
            <p className="text-sm font-black text-white italic tracking-widest">{services.length}</p>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="text-right">
            <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.4em] mb-1">Global Standard</p>
            <p className="text-sm font-black text-blue-500 italic tracking-widest">VERIFIED</p>
          </div>
        </div>
      </div>

      {/* Service Grid */}
      <div className="grid lg:grid-cols-2 gap-8">
        {filteredServices.length === 0 ? (
          <div className="lg:col-span-2 glass-card p-20 rounded-[50px] border-white/5 bg-white/[0.01] text-center">
            <Package className="w-12 h-12 text-white/10 mx-auto mb-6" />
            <p className="text-[10px] font-black text-white/20 uppercase tracking-widest italic">No matching services detected in logistic matrix.</p>
          </div>
        ) : (
          filteredServices.map((service, i) => (
            <div
              key={service.id}
              className="glass-card group p-10 rounded-[50px] border-white/5 bg-white/[0.01] hover:bg-white/[0.03] hover:border-white/10 transition-all duration-700 relative overflow-hidden"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {/* Background Glyph */}
              <div className="absolute -right-10 -bottom-10 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-700">
                <Package className="w-64 h-64 text-white" />
              </div>

              <div className="space-y-8 relative z-10">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-6">
                    <div className="w-20 h-20 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center text-white/20 group-hover:text-blue-500 group-hover:border-blue-500/30 transition-all duration-700 relative">
                      <Tag className="w-8 h-8" />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter">
                          {service.name || 'UNKNOWN_SERVICE'}
                        </h3>
                        <CheckCircle2 className={cn("w-4 h-4 text-blue-500")} />
                      </div>
                      <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] italic leading-tight">Sector ID: {service.id.split('-')[0]}</p>
                    </div>
                  </div>
                  <div className={cn(
                    "px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-[0.2em] border",
                    service.isActive ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-red-500/10 text-red-400 border-red-500/20"
                  )}>
                    {service.isActive ? 'ACTIVE_LISTING' : 'SUSPENDED'}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8 py-8 border-y border-white/5">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-[10px] font-bold text-white/40 uppercase tracking-widest">
                      <LayoutGrid className="w-3.5 h-3.5 text-blue-500/40" /> {service.type.toUpperCase()} UNIT
                    </div>
                    <div className="flex items-center gap-3 text-[10px] font-black text-emerald-500 uppercase tracking-widest">
                      <IndianRupee className="w-4 h-4" />
                      {service.amountPerHead ? `${service.amountPerHead} / UNIT` : `${service.amount} BASE`}
                    </div>
                  </div>
                  <div className="space-y-4 text-right flex flex-col items-end">
                    <div className="flex items-center gap-2 text-[10px] font-bold text-white/40 uppercase tracking-widest italic leading-relaxed">
                      Validation Status: <span className="text-blue-500">NOMINAL</span>
                    </div>
                    <div className="flex items-center gap-1 text-[8px] font-black text-white/10 uppercase tracking-[0.5em] mt-1">
                      Telemetry Verified
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button
                    onClick={() => toggleService(service.id)}
                    className={cn(
                      "flex-1 h-16 rounded-[24px] text-[10px] font-black uppercase tracking-widest shadow-2xl transition-all duration-700",
                      service.isActive
                        ? "bg-amber-500/10 hover:bg-amber-500 text-amber-500 hover:text-white border border-amber-500/20"
                        : "bg-emerald-600 hover:bg-emerald-500 text-white"
                    )}
                  >
                    {service.isActive ? <ShieldX className="w-4 h-4 mr-3" /> : <ShieldCheck className="w-4 h-4 mr-3" />}
                    {service.isActive ? 'SUSPEND_AVAILABILITY' : 'ACTIVATE_PROTOCOL'}
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={() => deleteService(service.id)}
                    className="w-20 h-16 rounded-[24px] bg-red-500/10 border border-red-500/20 hover:bg-red-500 text-red-500 hover:text-white transition-all shadow-none"
                  >
                    <Trash2 className="w-5 h-5" />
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
