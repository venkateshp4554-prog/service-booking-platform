'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/auth-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import Link from 'next/link'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toast } from 'sonner'
import { Loader2, User, Mail, MapPin, Phone, Lock, ArrowRight, Briefcase, Eye, EyeOff, Star } from 'lucide-react'

export default function RegisterPage() {
  const { register } = useAuth()
  const router = useRouter()
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    fullName: '',
    role: 'user',
    mobileNumber: '',
    streetAddress: '',
    area: '',
    city: '',
    pincode: ''
  })
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [addressMethod, setAddressMethod] = useState<'manual' | 'gps'>('manual')
  const [isLocating, setIsLocating] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      // Concatenate address fields
      const fullAddress = `${formData.streetAddress}, ${formData.area}, ${formData.city} - ${formData.pincode}`
      const submissionData = {
        ...formData,
        address: fullAddress
      }

      await register(submissionData)
      const roleName = formData.role === 'caterer' ? 'Caterer' : 'Customer'
      toast.success(`${roleName} account created!`, {
        description: "Please login to continue.",
        duration: 5000,
      })

      setTimeout(() => {
        router.push('/login')
      }, 2000)
    } catch (err: any) {
      if (err.data && err.data.errors) {
        const validationErrors = err.data.errors.map((e: any) => `${e.field}: ${e.message}`).join(', ')
        setError(`Validation Failed: ${validationErrors}`)
        toast.error('Validation Error', {
          description: validationErrors
        })
      } else {
        const errorMessage = err.message || 'Registration failed'
        setError(errorMessage)
        toast.error(errorMessage)
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleFetchLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser")
      return
    }

    setIsLocating(true)
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          )
          const data = await response.json()

          if (data && data.address) {
            const addr = data.address
            const street = [addr.house_number, addr.road].filter(Boolean).join(' ') || addr.pedestrian || addr.suburb || ''
            const town = addr.city || addr.town || addr.village || addr.suburb || ''
            const area = addr.neighbourhood || addr.suburb || addr.subdivision || ''
            const pincode = addr.postcode || ''

            setFormData(prev => ({
              ...prev,
              streetAddress: street,
              area: area,
              city: town,
              pincode: pincode
            }))
            toast.success("Location fetched successfully")
          } else {
            toast.error("Could not determine address from your location")
          }
        } catch (err) {
          console.error("Geocoding error:", err)
          toast.error("Failed to convert location to address")
        } finally {
          setIsLocating(false)
        }
      },
      (error) => {
        console.error("Geolocation error:", error)
        let message = "Failed to fetch your location"
        if (error.code === 1) message = "Location permission denied"
        else if (error.code === 2) message = "Location unavailable"
        else if (error.code === 3) message = "Location request timed out"

        toast.error(message)
        setIsLocating(false)
      },
      { enableHighAccuracy: true, timeout: 10000 }
    )
  }

  return (
    <div className="min-h-screen w-full relative flex items-center justify-center p-2 sm:p-4 overflow-hidden bg-zinc-950">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-all duration-1000"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 w-full max-w-[800px] animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="w-full bg-zinc-900/70 backdrop-blur-3xl rounded-[32px] border border-white/20 p-5 md:p-8 shadow-2xl relative overflow-hidden">
          {/* Top Shine */}
          <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-white/30 to-transparent" />

          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-blue-500 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/40">
                <Star className="text-white fill-current w-4 h-4" />
              </div>
              <span className="text-lg font-black tracking-tighter italic text-white uppercase leading-none">CaterX</span>
            </div>
            <div className="text-right">
              <h2 className="text-xl font-bold text-white leading-tight">Create Account</h2>
              <p className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Join the network</p>
            </div>
          </div>

          <form onSubmit={handleRegister} className="space-y-4">
            {/* Role Switcher */}
            <div className="flex justify-center mb-2">
              <div className="p-1 bg-white/5 border border-white/10 rounded-xl inline-flex w-full max-w-[400px]">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'user' })}
                  className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all ${formData.role === 'user' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-white/40 hover:text-white/60'}`}
                >
                  I want to Book
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'caterer' })}
                  className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all ${formData.role === 'caterer' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-white/40 hover:text-white/60'}`}
                >
                  I provide services
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-white/50 ml-1">Full Name</label>
                <div className="relative group">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/30 group-focus-within:text-blue-400 transition-colors" />
                  <Input name="fullName" placeholder="Enter full name" className="h-10 pl-10 bg-white/10 border-white/10 text-white text-xs placeholder:text-white/30 focus:bg-white/15 focus:border-blue-500/50 rounded-xl transition-all" value={formData.fullName} onChange={handleChange} required />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-white/50 ml-1">Username</label>
                <div className="relative group">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/30 group-focus-within:text-blue-400 transition-colors" />
                  <Input name="username" placeholder="Choose username" className="h-10 pl-10 bg-white/10 border-white/10 text-white text-xs placeholder:text-white/30 focus:bg-white/15 focus:border-blue-500/50 rounded-xl transition-all" value={formData.username} onChange={handleChange} required />
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-white/50 ml-1">Email</label>
                <div className="relative group">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/30 group-focus-within:text-blue-400 transition-colors" />
                  <Input name="email" type="email" placeholder="email@example.com" className="h-10 pl-10 bg-white/10 border-white/10 text-white text-xs placeholder:text-white/30 focus:bg-white/15 focus:border-blue-500/50 rounded-xl transition-all" value={formData.email} onChange={handleChange} required />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-white/50 ml-1">Mobile</label>
                <div className="relative group">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/30 group-focus-within:text-blue-400 transition-colors" />
                  <Input name="mobileNumber" placeholder="Phone number" className="h-10 pl-10 bg-white/10 border-white/10 text-white text-xs placeholder:text-white/30 focus:bg-white/15 focus:border-blue-500/50 rounded-xl transition-all" value={formData.mobileNumber} onChange={handleChange} required />
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-1">
              <div className="flex items-center justify-between ml-1 text-white/80">
                <label className="text-[10px] font-black uppercase tracking-widest text-white/50">Address Info</label>
                <div className="flex bg-white/5 p-0.5 rounded-lg border border-white/10">
                  <button
                    type="button"
                    onClick={() => setAddressMethod('manual')}
                    className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest transition-all ${addressMethod === 'manual' ? 'bg-blue-600 text-white' : 'text-white/40'}`}
                  >
                    Manual
                  </button>
                  <button
                    type="button"
                    onClick={() => setAddressMethod('gps')}
                    className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest transition-all ${addressMethod === 'gps' ? 'bg-blue-600 text-white' : 'text-white/40'}`}
                  >
                    GPS
                  </button>
                </div>
              </div>

              <div className="grid md:grid-cols-4 gap-3">
                <div className="md:col-span-2 space-y-1">
                  <div className="relative group">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/30 group-focus-within:text-blue-400 transition-colors" />
                    <Input
                      name="streetAddress"
                      placeholder="Street Address"
                      className="h-10 pl-10 pr-10 bg-white/10 border-white/10 text-white text-xs placeholder:text-white/30 focus:bg-white/15 focus:border-blue-500/50 rounded-xl transition-all"
                      value={formData.streetAddress}
                      onChange={handleChange}
                      readOnly={addressMethod === 'gps' && isLocating}
                      required
                    />
                    {addressMethod === 'gps' && (
                      <button
                        type="button"
                        onClick={handleFetchLocation}
                        disabled={isLocating}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-400 hover:text-blue-300 transition-colors disabled:opacity-50"
                      >
                        {isLocating ? <Loader2 className="w-3 h-3 animate-spin text-white/40" /> : <MapPin className="w-3.5 h-3.5" />}
                      </button>
                    )}
                  </div>
                </div>
                <div className="space-y-1">
                  <Input name="area" placeholder="Area" className="h-10 px-3 bg-white/10 border-white/10 text-white text-xs placeholder:text-white/30 focus:bg-white/15 focus:border-blue-500/50 rounded-xl transition-all" value={formData.area} onChange={handleChange} required />
                </div>
                <div className="space-y-1 flex gap-2">
                  <Input name="city" placeholder="City" className="h-10 px-3 flex-1 bg-white/10 border-white/10 text-white text-xs placeholder:text-white/30 focus:bg-white/15 focus:border-blue-500/50 rounded-xl transition-all" value={formData.city} onChange={handleChange} required />
                  <Input name="pincode" placeholder="Pin" className="h-10 px-3 w-16 bg-white/10 border-white/10 text-white text-xs placeholder:text-white/30 focus:bg-white/15 focus:border-blue-500/50 rounded-xl transition-all" value={formData.pincode} onChange={handleChange} required />
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 items-end">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-white/50 ml-1">Password</label>
                <div className="relative group">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/30 group-focus-within:text-blue-400 transition-colors" />
                  <Input
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="h-10 pl-10 pr-10 bg-white/10 border-white/10 text-white text-xs placeholder:text-white/30 focus:bg-white/15 focus:border-blue-500/50 rounded-xl transition-all"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full h-10 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold uppercase tracking-widest text-xs shadow-lg shadow-blue-600/20 transition-all active:scale-[0.98] disabled:opacity-50"
                disabled={isLoading}
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <div className="flex items-center gap-2">
                    Create <ArrowRight className="w-4 h-4" />
                  </div>
                )}
              </Button>
            </div>

            {error && (
              <div className="p-2 bg-red-500/10 border border-red-500/20 rounded-lg text-red-200 text-[10px] flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-red-500 animate-pulse" />
                {error}
              </div>
            )}
          </form>

          <div className="mt-6 text-center border-t border-white/10 pt-4">
            <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest">
              Already have an account?{' '}
              <Link href="/login" className="text-blue-400 font-black hover:text-blue-300 underline underline-offset-4 decoration-blue-400/30">
                Log In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
