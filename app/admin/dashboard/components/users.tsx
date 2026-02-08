'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { api } from '@/lib/api'
import { toast } from 'sonner'
import { Loader2, User, Mail, Shield, Zap, Search, Fingerprint, Activity, Power, XCircle, CheckCircle2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AdminUser {
  id: string
  fullName: string
  username: string
  email: string
  mobileNumber: string
  role: string
  isActive: boolean
}

export default function AdminUsers() {
  const [users, setUsers] = useState<AdminUser[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      const data = await api.admin.getUsers()
      setUsers(data)
    } catch (error) {
      console.error('Failed to fetch users', error)
      toast.error('Identity fetch failed')
    } finally {
      setLoading(false)
    }
  }

  const toggleUserStatus = async (userId: string, currentStatus: boolean) => {
    try {
      await api.admin.updateUserStatus(userId, !currentStatus)
      setUsers(users.map(u => u.id === userId ? { ...u, isActive: !currentStatus } : u))
      toast.success(`Identity status updated: ${!currentStatus ? 'AUTHORIZED' : 'REVOKED'}`)
    } catch (error) {
      toast.error('Status override failed')
    }
  }

  const filteredUsers = users.filter(u =>
    u.fullName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.username?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-6">
        <div className="relative">
          <Loader2 className="h-12 w-12 animate-spin text-blue-500/20" />
          <Fingerprint className="absolute inset-0 m-auto h-5 w-5 text-blue-500 animate-pulse" />
          <div className="absolute inset-0 blur-2xl bg-blue-500/10 rounded-full animate-pulse" />
        </div>
        <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Decrypting User Registry</p>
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
            placeholder="SEARCH IDENTITY REGISTRY..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-14 w-full pl-14 pr-8 bg-white/5 border border-white/10 text-white rounded-2xl focus:border-blue-500/50 transition-all font-bold tracking-widest uppercase text-[10px]"
          />
        </div>
        <div className="flex items-center gap-6 px-4">
          <div className="text-right">
            <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.4em] mb-1">Total Identities</p>
            <p className="text-sm font-black text-white italic tracking-widest">{users.length}</p>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="text-right">
            <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.4em] mb-1">Secure Status</p>
            <p className="text-sm font-black text-emerald-500 italic tracking-widest">NOMINAL</p>
          </div>
        </div>
      </div>

      {/* User Matrix */}
      <div className="grid gap-6">
        {filteredUsers.length === 0 ? (
          <div className="glass-card p-20 rounded-[50px] border-white/5 bg-white/[0.01] text-center">
            <XCircle className="w-12 h-12 text-white/10 mx-auto mb-6" />
            <p className="text-[10px] font-black text-white/20 uppercase tracking-widest italic">No matching identities found in data stream.</p>
          </div>
        ) : (
          filteredUsers.map((user, i) => (
            <div
              key={user.id}
              className="glass-card group p-8 rounded-[40px] border-white/5 bg-white/[0.01] hover:bg-white/[0.03] hover:border-white/10 transition-all duration-500 overflow-hidden relative"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              {/* Background Glyph */}
              <div className="absolute -right-10 -bottom-10 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity">
                <User className="w-40 h-40 text-white" />
              </div>

              <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
                <div className="flex items-center gap-8 w-full md:w-auto">
                  <div className="w-20 h-20 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center text-white/20 group-hover:text-blue-500 group-hover:border-blue-500/30 transition-all duration-500 relative">
                    {user.role === 'admin' ? <Shield className="w-8 h-8" /> : <User className="w-8 h-8" />}
                    <div className="absolute -top-2 -right-2 w-6 h-6 rounded-lg bg-black border border-white/10 flex items-center justify-center text-[8px] font-black text-white/40">
                      {i + 1}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <h3 className="text-xl font-black text-white italic uppercase tracking-tight group-hover:text-blue-400 transition-colors">
                        {user.fullName || 'UNKNOWN_ID'}
                      </h3>
                      <div className={cn(
                        "px-2 py-0.5 rounded-md text-[8px] font-black uppercase tracking-widest",
                        user.role === 'admin' ? "bg-purple-500/10 text-purple-400 border border-purple-500/20" : "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                      )}>
                        {user.role}
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-6">
                      <div className="flex items-center gap-2 text-[10px] font-bold text-white/20 uppercase tracking-widest">
                        <Mail className="w-3.5 h-3.5 text-blue-500/40" /> {user.email}
                      </div>
                      <div className="flex items-center gap-2 text-[10px] font-bold text-white/20 uppercase tracking-widest">
                        <Fingerprint className="w-3.5 h-3.5 text-purple-500/40" /> {user.username}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-10 w-full md:w-auto justify-between md:justify-end">
                  <div className="text-right">
                    <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.4em] mb-2">Access Status</p>
                    <div className="flex items-center gap-3 justify-end">
                      <span className={cn(
                        "text-[10px] font-black uppercase tracking-widest italic",
                        user.isActive ? "text-emerald-400" : "text-red-400"
                      )}>
                        {user.isActive ? 'AUTHORIZED' : 'REVOKED'}
                      </span>
                      <div className={cn(
                        "w-2 h-2 rounded-full shadow-lg",
                        user.isActive ? "bg-emerald-500 shadow-emerald-500/20" : "bg-red-500 shadow-red-500/20"
                      )} />
                    </div>
                  </div>

                  <Button
                    onClick={() => toggleUserStatus(user.id, user.isActive)}
                    className={cn(
                      "h-16 px-8 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-2xl transition-all duration-500",
                      user.isActive
                        ? "bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white border border-red-500/20 shadow-red-500/10"
                        : "bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-500/20"
                    )}
                  >
                    {user.isActive ? <Power className="w-4 h-4 mr-3" /> : <Zap className="w-4 h-4 mr-3" />}
                    {user.isActive ? 'TERMINATE_SESSION' : 'GRANT_ACCESS'}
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
