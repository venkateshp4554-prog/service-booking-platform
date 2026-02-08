'use client'

import React from "react"
import { useState } from 'react'
import { useAuth } from '@/contexts/auth-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { User } from '@/lib/types'
import {
  User as UserIcon,
  Mail,
  Phone,
  MapPin,
  KeyRound,
  ShieldCheck,
  Edit,
  Save,
  X,
  HelpCircle,
  ExternalLink,
  MessageSquare,
  Building,
  Fingerprint
} from 'lucide-react'
import { cn } from '@/lib/utils'

export default function CatererProfile() {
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

    setMessage('Identity protocols updated successfully.')
    setIsEditing(false)
    setTimeout(() => setMessage(''), 3000)
  }

  if (!user) return null

  return (
    <div className="space-y-12">
      {/* Identity Card */}
      <div className="glass-card rounded-[50px] border-white/10 overflow-hidden shadow-2xl animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="p-10 md:p-12 border-b border-white/5 bg-white/[0.02] flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-1 bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
              <p className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.4em]">Merchant Identity</p>
            </div>
            <h2 className="text-4xl font-black text-white italic uppercase tracking-tighter">Profile <span className="text-emerald-500">Registry</span></h2>
            <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Manage your catering enterprise credentials and secure access vectors.</p>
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
              "h-14 px-8 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg transition-all duration-500",
              isEditing
                ? "bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white border border-red-500/20 shadow-red-500/10"
                : "bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/20"
            )}
          >
            {isEditing ? <X className="w-4 h-4 mr-3" /> : <Edit className="w-4 h-4 mr-3" />}
            {isEditing ? 'Abort Reconfiguration' : 'Update Credentials'}
          </Button>
        </div>

        <div className="p-10 md:p-12">
          {message && (
            <div className="mb-10 p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 flex items-center gap-4 text-emerald-400 animate-in zoom-in-95 duration-500">
              <ShieldCheck className="w-6 h-6 shrink-0" />
              <p className="text-[10px] font-black uppercase tracking-widest">{message}</p>
            </div>
          )}

          {isEditing ? (
            <form className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-1">Business Name</Label>
                  <div className="relative group">
                    <UserIcon className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
                    <Input
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="pl-14 h-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-emerald-500/50 transition-all font-bold tracking-widest uppercase text-xs px-6"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-1">Communication Channel</Label>
                  <div className="relative group">
                    <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-500" />
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="pl-14 h-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-blue-500/50 transition-all font-bold tracking-widest uppercase text-xs px-6"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-1">Secure Mobile Link</Label>
                  <div className="relative group">
                    <Phone className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-500" />
                    <Input
                      name="mobileNumber"
                      value={formData.mobileNumber}
                      onChange={handleChange}
                      className="pl-14 h-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-amber-500/50 transition-all font-bold tracking-widest uppercase text-xs px-6"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-1">Sector Street</Label>
                    <Input
                      name="streetAddress"
                      value={formData.streetAddress}
                      onChange={handleChange}
                      placeholder="STREET..."
                      className="h-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-emerald-500/50 transition-all font-bold tracking-widest uppercase text-[10px] px-6"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-1">Area Vector</Label>
                    <Input
                      name="area"
                      value={formData.area}
                      onChange={handleChange}
                      placeholder="LANDMARK..."
                      className="h-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-emerald-500/50 transition-all font-bold tracking-widest uppercase text-[10px] px-6"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-1">City Hub</Label>
                    <Input
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="CITY..."
                      className="h-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-emerald-500/50 transition-all font-bold tracking-widest uppercase text-[10px] px-6"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-1">Grid Code</Label>
                    <Input
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleChange}
                      placeholder="000000"
                      className="h-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-emerald-500/50 transition-all font-bold tracking-widest uppercase text-[10px] px-6"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-10 border-t border-white/5 space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-1.5 h-6 bg-purple-500 rounded-full" />
                  <h3 className="text-xl font-black text-white italic uppercase tracking-tight">Security Augmentation</h3>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-1">New Access Key</Label>
                    <div className="relative group">
                      <KeyRound className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-500" />
                      <Input
                        type="password"
                        name="newPassword"
                        value={formData.newPassword}
                        onChange={handleChange}
                        placeholder="••••••••"
                        className="pl-14 h-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-purple-500/50 transition-all font-bold tracking-widest uppercase text-xs px-6"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-1">Confirm Access Key</Label>
                    <div className="relative group">
                      <ShieldCheck className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
                      <Input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        placeholder="••••••••"
                        className="pl-14 h-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-emerald-500/50 transition-all font-bold tracking-widest uppercase text-xs px-6"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <Button
                type="button"
                onClick={handleSaveProfile}
                className="w-full h-20 rounded-[28px] bg-emerald-600 hover:bg-emerald-500 text-white text-[12px] font-black uppercase tracking-[0.4em] shadow-2xl shadow-emerald-500/20 group"
              >
                <Save className="w-6 h-6 mr-4 group-hover:scale-110 transition-transform" /> Commit Changes to Registry
              </Button>
            </form>
          ) : (
            <div className="grid md:grid-cols-2 gap-10 animate-in fade-in zoom-in-95 duration-700">
              <div className="glass-card p-10 rounded-[40px] border-white/5 bg-white/[0.01] relative overflow-hidden group">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500 opacity-5 blur-3xl rounded-full" />
                <div className="space-y-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500">
                      <Building className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.4em]">Operational Entity</p>
                      <h3 className="text-xl font-black text-white italic uppercase tracking-tight">{user.fullName}</h3>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center gap-6">
                      <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
                      <div>
                        <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mb-1">Communication</p>
                        <p className="text-sm font-bold text-white/60 tracking-widest uppercase">{user.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]" />
                      <div>
                        <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mb-1">Mobile Vector</p>
                        <p className="text-sm font-bold text-white/60 tracking-widest uppercase">{user.mobileNumber}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass-card p-10 rounded-[40px] border-white/5 bg-white/[0.01] relative overflow-hidden group">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-500 opacity-5 blur-3xl rounded-full" />
                <div className="space-y-8 h-full flex flex-col justify-between">
                  <div className="space-y-8">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500">
                        <MapPin className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.4em]">Sector Deployment</p>
                        <h3 className="text-xl font-black text-white italic uppercase tracking-tight">Geo-Registry</h3>
                      </div>
                    </div>

                    <div className="flex gap-6">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] mt-2" />
                      <div>
                        <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mb-2">Deployed Address</p>
                        <p className="text-sm font-bold text-white/60 tracking-wide uppercase italic leading-relaxed">{user.address || 'PENDING DEPLOYMENT'}</p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                    <p className="text-[8px] font-black text-white/10 uppercase tracking-widest italic">Identity sync active</p>
                    <Fingerprint className="w-5 h-5 text-white/5" />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Support Card */}
      <div className="glass-card rounded-[50px] border-white/10 overflow-hidden relative group animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
          <HelpCircle className="w-32 h-32 text-emerald-500" />
        </div>

        <div className="p-10 md:p-12 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="space-y-4 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                <MessageSquare className="w-6 h-6 text-emerald-500" />
              </div>
              <h3 className="text-2xl font-black text-white italic uppercase tracking-tight">Tactical Support</h3>
            </div>
            <p className="text-white/40 text-[10px] font-bold uppercase tracking-[0.2em] max-w-md">Need expert intervention in your operational registry? Our support architects are online.</p>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-right hidden md:block">
              <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mb-1">Inquiry Protocol</p>
              <p className="text-xs font-bold text-emerald-400 uppercase tracking-widest">SUPPORT@SERVICEX.COM</p>
            </div>
            <Button
              variant="ghost"
              className="h-16 px-10 bg-white/5 hover:bg-emerald-600 hover:text-white transition-all text-white/40 rounded-[24px] text-[10px] font-black uppercase tracking-widest border border-white/10 group"
            >
              Raise Strategic Query <ExternalLink className="w-4 h-4 ml-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
