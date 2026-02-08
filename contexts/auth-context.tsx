'use client'

import React from "react"

import { createContext, useContext, useState, useEffect } from 'react'
import type { UserRole, User } from '@/lib/types'
import { api } from '@/lib/api'
import { useRouter } from 'next/navigation'



interface AuthContextType {
  user: User | null
  token: string | null
  isLoading: boolean
  login: (credentials: any) => Promise<void>
  register: (userData: any) => Promise<void>
  logout: () => void
  checkAuth: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  const checkAuth = async () => {
    const storedToken = localStorage.getItem('servicex-token')
    if (storedToken) {
      try {
        // Fetch user profile from backend using the token
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/profile`, {
          headers: { Authorization: `Bearer ${storedToken}` }
        })
        const data = await res.json()
        if (data.status === 'success') {
          setUser(data.data)
          setToken(storedToken)
        } else {
          // Token invalid
          logout()
        }
      } catch (error) {
        console.error('Auth check failed', error)
      }
    }
    setIsLoading(false)
  }

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('servicex-user')
    const storedToken = localStorage.getItem('servicex-token')

    if (storedUser && storedToken) {
      try {
        const parsedUser = JSON.parse(storedUser)
        setUser(parsedUser)
        setToken(storedToken)
        // Optionally verify token validity immediately
        checkAuth()
      } catch (error) {
        console.log('[Auth] Failed to parse stored user')
        logout()
      }
    } else {
      setIsLoading(false)
    }
  }, [])

  const login = async (credentials: any) => {
    try {
      const { session, user: authUser, profile } = await api.auth.login(credentials);

      // Construct user object matching our Type definition
      // Note: profile from login API (Supabase) might differ slightly from our DB profile
      // For consistency, we might want to fetch the full profile from our API after login, 
      // but let's use what we have for now and assume the API returns necessary fields.
      // Based on previous files, profile contains role, fullName, etc.

      const userData: any = {
        id: profile.id,
        email: profile.email,
        username: profile.username,
        fullName: profile.fullName,
        mobileNumber: profile.mobileNumber,
        address: profile.address,
        role: profile.role,
        isActive: profile.isActive,
        // Add other fields if necessary
      }

      setUser(userData)
      setToken(session.access_token)
      localStorage.setItem('servicex-user', JSON.stringify(userData))
      localStorage.setItem('servicex-token', session.access_token)

      router.push(`/${userData.role}/dashboard`)
    } catch (error) {
      console.error('Login failed', error);
      throw error;
    }
  }

  const register = async (inputData: any) => {
    try {
      await api.auth.register(inputData);
      // Registration successful, now the user can login.
    } catch (error) {
      console.error('Registration failed', error);
      throw error;
    }
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('servicex-user')
    localStorage.removeItem('servicex-token')
    router.push('/login')
  }

  return (
    <AuthContext.Provider value={{ user, token, isLoading, login, register, logout, checkAuth }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
