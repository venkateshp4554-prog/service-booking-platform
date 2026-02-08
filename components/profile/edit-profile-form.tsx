'use client'

import React, { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/auth-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { Loader2, MapPin, User, Phone, Mail, Navigation, Compass, CheckCircle2, Save } from 'lucide-react'
import { cn } from '@/lib/utils'

export function EditProfileForm() {
    const { user, token } = useAuth()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        fullName: '',
        mobileNumber: '',
        email: '',
        streetAddress: '',
        area: '',
        city: '',
        pincode: '',
    })
    const [addressMethod, setAddressMethod] = useState<'manual' | 'gps'>('manual')
    const [isLocating, setIsLocating] = useState(false)

    useEffect(() => {
        if (user) {
            let street = '', area = '', city = '', pincode = ''
            if (user.address) {
                const parts = user.address.split(', ')
                if (parts.length >= 3) {
                    street = parts[0] || ''
                    area = parts[1] || ''
                    const lastPart = parts[2] || ''
                    if (lastPart.includes(' - ')) {
                        const [cityName, pin] = lastPart.split(' - ')
                        city = cityName || ''
                        pincode = pin || ''
                    } else {
                        city = lastPart
                    }
                } else {
                    street = user.address
                }
            }

            setFormData({
                fullName: user.fullName || '',
                mobileNumber: user.mobileNumber || '',
                email: user.email || '',
                streetAddress: street,
                area: area,
                city: city,
                pincode: pincode,
            })
        }
    }, [user])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/profile`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    ...formData,
                    address: `${formData.streetAddress}, ${formData.area}, ${formData.city} - ${formData.pincode}`
                })
            })
            const data = await res.json()

            if (data.status === 'success') {
                toast.success('Identity registry updated successfully')
                window.location.reload()
            } else {
                toast.error(data.message || 'Registry update failed')
            }
        } catch (error) {
            toast.error('An error occurred during synchronization')
        } finally {
            setLoading(false)
        }
    }

    const handleFetchLocation = () => {
        if (!navigator.geolocation) {
            toast.error("Geolocation terminal not supported")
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
                        toast.success("Geo-coordinates resolved successfully")
                    } else {
                        toast.error("Unable to resolve Geo-coordinates to address")
                    }
                } catch (err) {
                    console.error("Geocoding error:", err)
                    toast.error("Failed to convert coordinates to registry data")
                } finally {
                    setIsLocating(false)
                }
            },
            (error) => {
                console.error("Geolocation error:", error)
                let message = "Failed to fetch Geo-coordinates"
                if (error.code === 1) message = "Geo-permission denied"
                else if (error.code === 2) message = "Geo-unavailable"
                else if (error.code === 3) message = "Geo-request timed out"

                toast.error(message)
                setIsLocating(false)
            },
            { enableHighAccuracy: true, timeout: 10000 }
        )
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                    <Label className="text-[10px] font-black text-white/70 uppercase tracking-[0.2em] ml-1">Identity Name</Label>
                    <div className="relative group">
                        <User className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
                        <Input
                            placeholder="IDENTIFIER..."
                            value={formData.fullName}
                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                            required
                            className="h-14 pl-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-emerald-500/50 transition-all font-bold tracking-widest uppercase text-xs"
                        />
                    </div>
                </div>

                <div className="space-y-3">
                    <Label className="text-[10px] font-black text-white/70 uppercase tracking-[0.2em] ml-1">Secure Mobile</Label>
                    <div className="relative group">
                        <Phone className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-500" />
                        <Input
                            type="tel"
                            placeholder="MOBILE VECTOR..."
                            value={formData.mobileNumber}
                            onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                            required
                            className="h-14 pl-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-amber-500/50 transition-all font-bold tracking-widest uppercase text-xs"
                        />
                    </div>
                </div>
            </div>

            <div className="space-y-6 pt-6 border-t border-white/5">
                <div className="flex items-center justify-between px-1">
                    <Label className="text-[10px] font-black text-white/70 uppercase tracking-[0.2em]">Sector Assignment</Label>
                    <div className="flex bg-white/5 p-1 rounded-xl border border-white/5">
                        <button
                            type="button"
                            onClick={() => setAddressMethod('manual')}
                            className={cn(
                                "px-4 py-1.5 rounded-lg text-[9px] font-black transition-all uppercase tracking-widest",
                                addressMethod === 'manual' ? "bg-emerald-500 text-black shadow-lg" : "text-white/60 hover:text-white/80"
                            )}
                        >
                            MANUAL
                        </button>
                        <button
                            type="button"
                            onClick={() => setAddressMethod('gps')}
                            className={cn(
                                "px-4 py-1.5 rounded-lg text-[9px] font-black transition-all uppercase tracking-widest",
                                addressMethod === 'gps' ? "bg-emerald-500 text-black shadow-lg" : "text-white/60 hover:text-white/80"
                            )}
                        >
                            AUTO-GPS
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                        <Label className="text-[10px] font-black text-white/70 uppercase tracking-[0.2em] ml-1">Street Vector</Label>
                        <div className="relative group">
                            <MapPin className="absolute left-6 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-500 group-hover:scale-110 transition-transform" />
                            {addressMethod === 'gps' ? (
                                <div className="flex gap-3">
                                    <Input
                                        placeholder="GEO-FETCH PENDING..."
                                        value={formData.streetAddress}
                                        onChange={(e) => setFormData({ ...formData, streetAddress: e.target.value })}
                                        readOnly={isLocating}
                                        required
                                        className="h-14 pl-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-blue-500/50 transition-all font-bold tracking-widest uppercase text-xs flex-1"
                                    />
                                    <Button
                                        type="button"
                                        onClick={handleFetchLocation}
                                        disabled={isLocating}
                                        className="h-14 w-14 rounded-2xl bg-blue-500 hover:bg-blue-400 text-black shadow-lg shadow-blue-500/20 shrink-0"
                                    >
                                        {isLocating ? <Loader2 className="h-5 w-5 animate-spin" /> : <Navigation className="h-5 w-5" />}
                                    </Button>
                                </div>
                            ) : (
                                <Input
                                    placeholder="STREET..."
                                    value={formData.streetAddress}
                                    onChange={(e) => setFormData({ ...formData, streetAddress: e.target.value })}
                                    required
                                    className="h-14 pl-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-blue-500/50 transition-all font-bold tracking-widest uppercase text-xs"
                                />
                            )}
                        </div>
                    </div>
                    <div className="space-y-3">
                        <Label className="text-[10px] font-black text-white/70 uppercase tracking-[0.2em] ml-1">Area / Landmark</Label>
                        <Input
                            placeholder="LANDMARK..."
                            value={formData.area}
                            onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                            required
                            className="h-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-emerald-500/50 transition-all font-bold tracking-widest uppercase text-xs px-6"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                        <Label className="text-[10px] font-black text-white/70 uppercase tracking-[0.2em] ml-1">City Hub</Label>
                        <Input
                            placeholder="CITY..."
                            value={formData.city}
                            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                            required
                            className="h-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-emerald-500/50 transition-all font-bold tracking-widest uppercase text-xs px-6"
                        />
                    </div>
                    <div className="space-y-3">
                        <Label className="text-[10px] font-black text-white/70 uppercase tracking-[0.2em] ml-1">Grid Code</Label>
                        <Input
                            placeholder="000000"
                            value={formData.pincode}
                            onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                            required
                            className="h-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-emerald-500/50 transition-all font-bold tracking-widest uppercase text-xs px-6"
                        />
                    </div>
                </div>
            </div>

            <Button
                type="submit"
                className="w-full h-20 rounded-[28px] bg-emerald-600 hover:bg-emerald-500 text-white text-[12px] font-black uppercase tracking-[0.4em] shadow-2xl shadow-emerald-500/20 group"
                disabled={loading}
            >
                {loading ? (
                    <>
                        <Loader2 className="mr-4 h-6 w-6 animate-spin" /> SYNCHRONIZING...
                    </>
                ) : (
                    <>
                        <Save className="mr-4 h-6 w-6 group-hover:scale-110 transition-transform" /> Commit Changes to Registry
                    </>
                )}
            </Button>
        </form>
    )
}
