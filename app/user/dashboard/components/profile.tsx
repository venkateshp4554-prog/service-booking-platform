'use client'

import { useState } from 'react'
import { useAuth } from '@/contexts/auth-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import type { User } from '@/lib/types'
import {
  User as UserIcon,
  Mail,
  Phone,
  MapPin,
  Lock,
  Edit3,
  Save,
  X,
  ShieldCheck,
  LifeBuoy,
  ChevronRight
} from 'lucide-react'
import { cn } from '@/lib/utils'

export default function UserProfile() {
  const { user } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    mobileNumber: user?.mobileNumber || '',
    streetAddress: '',
    area: '',
    city: '',
    pincode: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [message, setMessage] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSaveProfile = () => {
    if (!user) return

    const allUsers = JSON.parse(localStorage.getItem('servicex-users') || '[]')
    const fullAddress = `${formData.streetAddress}, ${formData.area}, ${formData.city} - ${formData.pincode}`
    const updatedUsers = allUsers.map((u: User) =>
      u.id === user.id
        ? {
          ...u,
          fullName: formData.fullName,
          email: formData.email,
          mobileNumber: formData.mobileNumber,
          address: fullAddress,
          ...(formData.newPassword && formData.newPassword === formData.confirmPassword
            ? { password: formData.newPassword }
            : {}),
          updatedAt: new Date(),
        }
        : u
    )

    localStorage.setItem('servicex-users', JSON.stringify(updatedUsers))
    const updatedUser = updatedUsers.find((u: User) => u.id === user.id)
    localStorage.setItem('servicex-user', JSON.stringify(updatedUser))

    setMessage('Identity Matrix Synchronized')
    setIsEditing(false)
    setTimeout(() => setMessage(''), 3000)
  }

  if (!user) return null

  return (
    <div className="grid lg:grid-cols-3 gap-8 items-start">
      {/* Profile Record Card */}
      <div className="lg:col-span-2 space-y-8 animate-in fade-in slide-in-from-left-8 duration-1000">
        <div className="glass-card rounded-[40px] border-white/10 overflow-hidden">
          <div className="p-8 md:p-10 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white/[0.02]">
            <div className="flex items-center gap-6">
              <div className="relative">
                <div className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center border border-white/10 shadow-2xl">
                  <UserIcon className="w-10 h-10 text-slate-300" />
                </div>
                {isEditing && (
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center border border-black shadow-[0_0_15px_rgba(37,99,235,0.5)]">
                    <Edit3 className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>
              <div className="space-y-1">
                <h2 className="text-2xl font-black text-white italic uppercase tracking-tight">Identity <span className="text-slate-500">Manual</span></h2>
                <p className="text-[10px] font-black text-white/60 uppercase tracking-[0.2em]">Record ID: {user.id.substring(0, 8)}</p>
              </div>
            </div>

            <Button
              onClick={() => {
                if (!isEditing) {
                  let street = '', areaAddress = '', cityName = '', pin = ''
                  if (user.address) {
                    const parts = user.address.split(', ')
                    if (parts.length >= 3) {
                      street = parts[0] || ''
                      areaAddress = parts[1] || ''
                      const lastPart = parts[2] || ''
                      if (lastPart.includes(' - ')) {
                        const [c, p] = lastPart.split(' - ')
                        cityName = c || ''
                        pin = p || ''
                      } else {
                        cityName = lastPart
                      }
                    } else {
                      street = user.address
                    }
                  }
                  setFormData({
                    ...formData,
                    fullName: user.fullName || '',
                    email: user.email || '',
                    mobileNumber: user.mobileNumber || '',
                    streetAddress: street,
                    area: areaAddress,
                    city: cityName,
                    pincode: pin,
                    newPassword: '',
                    confirmPassword: '',
                  })
                }
                setIsEditing(!isEditing)
              }}
              className={cn(
                "h-12 px-8 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all",
                isEditing ? "bg-red-500/10 text-red-400 hover:bg-red-500/20 border-red-500/20" : "bg-white/5 text-white hover:bg-white/10 border-white/5"
              )}
            >
              {isEditing ? <><X className="w-4 h-4 mr-2" /> Abort</> : <><Edit3 className="w-4 h-4 mr-2" /> Modify Profile</>}
            </Button>
          </div>

          <div className="p-8 md:p-10">
            {message && (
              <div className="mb-10 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-emerald-400 text-[10px] font-black uppercase tracking-widest text-center animate-in zoom-in-95 duration-300">
                {message}
              </div>
            )}

            {isEditing ? (
              <div className="space-y-10">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-white/60 uppercase tracking-widest flex items-center gap-2">
                      <UserIcon className="w-3 h-3" /> Designated Name
                    </label>
                    <Input
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="h-14 bg-white/5 border-white/5 rounded-2xl text-white font-bold px-6 focus:border-blue-500/50 focus:ring-blue-500/20 transition-all"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-white/60 uppercase tracking-widest flex items-center gap-2">
                      <Mail className="w-3 h-3" /> Communication Node
                    </label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="h-14 bg-white/5 border-white/5 rounded-2xl text-white font-bold px-6 focus:border-blue-500/50 focus:ring-blue-500/20 transition-all"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-white/60 uppercase tracking-widest flex items-center gap-2">
                      <Phone className="w-3 h-3" /> Signal Line
                    </label>
                    <Input
                      name="mobileNumber"
                      value={formData.mobileNumber}
                      onChange={handleChange}
                      className="h-14 bg-white/5 border-white/5 rounded-2xl text-white font-bold px-6 focus:border-blue-500/50 focus:ring-blue-500/20 transition-all"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-white/60 uppercase tracking-widest flex items-center gap-2">
                      <MapPin className="w-3 h-3" /> deployment Sector
                    </label>
                    <Input
                      name="streetAddress"
                      value={formData.streetAddress}
                      onChange={handleChange}
                      placeholder="Street Protocol"
                      className="h-14 bg-white/5 border-white/5 rounded-2xl text-white font-bold px-6 focus:border-blue-500/50 focus:ring-blue-500/20 transition-all"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-8 pt-8 border-t border-white/5">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-white/60 uppercase tracking-widest">Zone/Area</label>
                    <Input name="area" value={formData.area} onChange={handleChange} className="h-14 bg-white/5 border-white/5 rounded-2xl text-white font-bold px-6 focus:border-blue-500/50 transition-all" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-white/60 uppercase tracking-widest">Base City</label>
                    <Input name="city" value={formData.city} onChange={handleChange} className="h-14 bg-white/5 border-white/5 rounded-2xl text-white font-bold px-6 focus:border-blue-500/50 transition-all" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-white/60 uppercase tracking-widest">Grid Code</label>
                    <Input name="pincode" value={formData.pincode} onChange={handleChange} className="h-14 bg-white/5 border-white/5 rounded-2xl text-white font-bold px-6 focus:border-blue-500/50 transition-all" />
                  </div>
                </div>

                <div className="pt-10 border-t border-white/5">
                  <h4 className="text-[11px] font-black text-white uppercase tracking-[0.2em] mb-8 flex items-center gap-3">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" /> Security Protocol Update
                  </h4>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-white/60 uppercase tracking-widest">New Authorization Key</label>
                      <Input type="password" name="newPassword" value={formData.newPassword} onChange={handleChange} placeholder="••••••••" className="h-14 bg-white/5 border-white/5 rounded-2xl text-white font-bold px-6 focus:border-emerald-500/50 transition-all" />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-white/60 uppercase tracking-widest">Confirm Key</label>
                      <Input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} placeholder="••••••••" className="h-14 bg-white/5 border-white/5 rounded-2xl text-white font-bold px-6 focus:border-emerald-500/50 transition-all" />
                    </div>
                  </div>
                </div>

                <Button onClick={handleSaveProfile} className="w-full h-16 bg-blue-600 hover:bg-blue-500 text-white rounded-3xl text-[11px] font-black uppercase tracking-[0.3em] shadow-2xl shadow-blue-600/20 transition-all mt-6">
                  <Save className="w-4 h-4 mr-3" /> Synchronize Matrix
                </Button>
              </div>
            ) : (
              <div className="space-y-12">
                <div className="grid md:grid-cols-2 gap-x-16 gap-y-10">
                  <div className="space-y-2 group">
                    <p className="text-[10px] font-black text-white/50 uppercase tracking-widest group-hover:text-blue-500 transition-colors">Designated Name</p>
                    <p className="text-xl font-black text-white italic uppercase tracking-tight">{user.fullName}</p>
                  </div>
                  <div className="space-y-2 group">
                    <p className="text-[10px] font-black text-white/50 uppercase tracking-widest group-hover:text-blue-500 transition-colors">Communication Node</p>
                    <p className="text-xl font-bold text-white tracking-wider">{user.email}</p>
                  </div>
                  <div className="space-y-2 group">
                    <p className="text-[10px] font-black text-white/50 uppercase tracking-widest group-hover:text-blue-500 transition-colors">Signal Line</p>
                    <p className="text-xl font-bold text-white tracking-[0.1em]">{user.mobileNumber}</p>
                  </div>
                  <div className="space-y-2 group">
                    <p className="text-[10px] font-black text-white/50 uppercase tracking-widest group-hover:text-blue-500 transition-colors">Active Grid Sector</p>
                    <p className="text-xl font-bold text-white/80 tracking-wide leading-tight">{user.address || 'Deployment Pending'}</p>
                  </div>
                </div>

                <div className="p-8 rounded-[30px] bg-white/[0.01] border border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                      <ShieldCheck className="w-6 h-6 text-emerald-500" />
                    </div>
                    <div>
                      <h4 className="text-[11px] font-black text-white uppercase tracking-widest">Security Clearance</h4>
                      <p className="text-[10px] text-white/70 font-bold uppercase tracking-widest mt-1">Status: Level 5 Verified</p>
                    </div>
                  </div>
                  <div className="flex -space-x-3">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-black bg-white/5" />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Support & Assets Column */}
      <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-1000 delay-200">
        <div className="glass-card p-10 rounded-[40px] border-white/10 relative overflow-hidden">
          <div className="absolute -left-20 -top-20 w-80 h-80 bg-blue-600/10 rounded-full blur-[100px]" />

          <div className="relative z-10">
            <h3 className="text-lg font-black text-white italic uppercase tracking-tight mb-8">Support <span className="text-blue-500">Node</span></h3>
            <p className="text-[11px] text-white/70 font-bold leading-relaxed mb-10 tracking-wide">
              Direct telemetry link to our operational support crew. Response latency: {'<'} 120ms.
            </p>

            <div className="space-y-6 mb-12">
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/5 group-hover:bg-blue-600/20 group-hover:border-blue-500/50 transition-all">
                  <Mail className="w-4 h-4 text-white/40 group-hover:text-white" />
                </div>
                <div className="space-y-0.5">
                  <p className="text-[9px] font-black text-white/20 uppercase tracking-widest">Secure Link</p>
                  <p className="text-[11px] font-bold text-white tracking-widest">OPS@CATERX.GRID</p>
                </div>
              </div>
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/5 group-hover:bg-emerald-600/20 group-hover:border-emerald-500/50 transition-all">
                  <LifeBuoy className="w-4 h-4 text-white/40 group-hover:text-white" />
                </div>
                <div className="space-y-0.5">
                  <p className="text-[9px] font-black text-white/20 uppercase tracking-widest">Help Matrix</p>
                  <p className="text-[11px] font-bold text-white tracking-widest">FAQ & PROTOCOLS</p>
                </div>
              </div>
            </div>

            <Button variant="ghost" className="w-full h-14 bg-white/5 hover:bg-white/10 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest border border-white/5 group">
              Establish Contact <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>

        <div className="glass-card p-8 rounded-[40px] border-white/5 bg-white/[0.01]">
          <h4 className="text-[10px] font-black text-white/60 uppercase tracking-widest mb-4">Encryption Logic</h4>
          <p className="text-[10px] text-white/50 font-bold leading-relaxed tracking-wide">
            All identity parameters are protected by end-to-end orbital encryption. Modify parameters with caution.
          </p>
        </div>
      </div>
    </div>
  )
}
