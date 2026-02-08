'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/auth-context'

export default function Home() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading) {
      if (user) {
        if (user.role === 'admin') {
          router.push('/admin/dashboard')
        } else if (user.role === 'caterer') {
          router.push('/caterer/dashboard')
        } else {
          router.push('/user/dashboard')
        }
      } else {
        router.push('/login')
      }
    }
  }, [user, isLoading, router])

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-primary/10 via-background to-accent/10">
      <div className="text-center space-y-6">
        <div className="inline-block">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center font-bold text-3xl text-white shadow-2xl">
            S
          </div>
        </div>
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">ServiceX</h1>
          <p className="text-muted-foreground text-lg">Professional Services Platform</p>
        </div>
        <div className="flex justify-center gap-2 pt-4">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse animation-delay-200" />
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse animation-delay-400" />
        </div>
        <p className="text-sm text-muted-foreground">Redirecting you...</p>
      </div>
    </div>
  )
}
