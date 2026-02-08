'use client'

import React, { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/auth-context'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Link from 'next/link'
import { Loader2, Mail, Lock, ArrowRight, Star, CheckCircle2, Quote, Eye, EyeOff } from 'lucide-react'

// Carousel Content
const SLIDES = [
  {
    title: "Grow Your Business Today.",
    subtitle: "Connect with verified professionals and manage your events seamlessly with our centralized platform.",
    color: "bg-indigo-600",
    testimonial: {
      text: "ServiceX transformed how we organize events. Finding a reliable caterer used to take weeks, now it takes minutes!",
      author: "Priya Sharma",
      role: "Event Planner",
      initials: "PS"
    }
  },
  {
    title: "Scale With Confidence.",
    subtitle: "Access a network of top-tier service providers vetted for quality and reliability. Your growth is our priority.",
    color: "bg-purple-600",
    testimonial: {
      text: "The best platform for scaling our catering business. The booking management tools are a lifesaver.",
      author: "Rahul Verma",
      role: "Head Chef, SpiceRot",
      initials: "RV"
    }
  },
  {
    title: "Seamless Event Management.",
    subtitle: "From booking to payment, handle every aspect of your event services in one intuitive dashboard.",
    color: "bg-pink-600",
    testimonial: {
      text: "Finally, a platform that understands the needs of modern event coordinators. Highly recommended!",
      author: "Anita Desai",
      role: "Wedding Coordinator",
      initials: "AD"
    }
  }
]

export default function LoginPage() {
  const { login } = useAuth()
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  // Carousel State
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      await login({ email, password })
    } catch (err: any) {
      setError(err.message || 'Login failed. Please check your credentials.')
    } finally {
      setIsLoading(false)
    }
  }

  const slide = SLIDES[currentSlide]

  return (
    <div className="min-h-screen w-full relative flex items-center justify-center p-4 overflow-hidden bg-zinc-950">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-all duration-1000"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" />
      </div>

      {/* Decorative Blur Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-500/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-6xl grid lg:grid-cols-2 lg:gap-12 items-center">

        {/* Left Side: Brand & Hero Text */}
        <div className="hidden lg:flex flex-col text-white space-y-6 animate-in fade-in slide-in-from-left-12 duration-1000">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/40">
              <Star className="text-white fill-current w-6 h-6" />
            </div>
            <span className="text-2xl font-black tracking-tighter italic">CATERX</span>
          </div>

          <div className="space-y-4">
            <h1 className="text-7xl font-black tracking-tight leading-[0.9]">
              EXPLORE<br />
              <span className="text-blue-400">FLAVORS.</span>
            </h1>
            <p className="text-xl text-white/80 max-w-md font-medium leading-relaxed">
              Where Your Culinary Dreams Become Reality. Connect with top-tier caterers for every occasion.
            </p>
          </div>

          <div className="flex items-center gap-6 pt-4">
            <div className="flex flex-col">
              <span className="text-3xl font-bold">500+</span>
              <span className="text-xs uppercase tracking-widest text-white/50 font-bold">Caterers</span>
            </div>
            <div className="w-px h-10 bg-white/20" />
            <div className="flex flex-col">
              <span className="text-3xl font-bold">10k+</span>
              <span className="text-xs uppercase tracking-widest text-white/50 font-bold">Events</span>
            </div>
          </div>
        </div>

        {/* Right Side: Login Card */}
        <div className="w-full flex justify-center lg:justify-end animate-in fade-in slide-in-from-bottom-12 duration-1000">
          <div className="w-full max-w-[450px] bg-zinc-900/60 backdrop-blur-3xl rounded-[40px] border border-white/20 p-8 md:p-12 shadow-2xl relative overflow-hidden">
            {/* Top Shine */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent" />

            <div className="mb-10 text-center lg:text-left">
              <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
              <p className="text-white/60 text-sm">Please enter your credentials to login.</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/70 ml-1">Email</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 group-focus-within:text-blue-400 transition-colors" />
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    className="h-14 pl-12 bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:bg-white/20 focus:border-blue-500/50 rounded-2xl transition-all"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between ml-1">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/70">Password</label>
                  <Link href="#" className="text-[10px] font-bold text-blue-400 hover:text-blue-300 uppercase tracking-tighter">Forgot password?</Link>
                </div>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 group-focus-within:text-blue-400 transition-colors" />
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••••••"
                    className="h-14 pl-12 pr-12 bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:bg-white/20 focus:border-blue-500/50 rounded-2xl transition-all"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-200 text-xs flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                  {error}
                </div>
              )}

              <Button
                type="submit"
                className="w-full h-14 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold shadow-xl shadow-blue-600/20 transition-all active:scale-[0.98] disabled:opacity-50"
                disabled={isLoading}
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  "SIGN IN"
                )}
              </Button>
            </form>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex-1 h-px bg-white/10" />
              <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">or</span>
              <div className="flex-1 h-px bg-white/10" />
            </div>

            <Button
              variant="outline"
              className="w-full h-14 mt-8 bg-transparent border-white/10 hover:bg-white/5 text-white rounded-2xl font-bold flex items-center justify-center gap-3 transition-all"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Sign in with Google
            </Button>

            <div className="mt-10 text-center">
              <p className="text-sm text-white/50 font-medium">
                Are you new?{' '}
                <Link href="/register" className="text-blue-400 font-bold hover:text-blue-300 underline underline-offset-4 decoration-blue-400/30">
                  Create an Account
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
