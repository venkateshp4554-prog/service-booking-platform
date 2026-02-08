'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Settings,
  Palette,
  IndianRupee,
  Mail,
  Save,
  ShieldCheck,
  Zap,
  Globe,
  Lock,
  Database,
  Info,
  ChevronRight,
  Sun,
  Moon,
  Sparkles,
  Loader2
} from 'lucide-react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

export default function AdminSettings() {
  const [theme, setTheme] = useState('light')
  const [commission, setCommission] = useState('10')
  const [supportEmail, setSupportEmail] = useState('support@servicex.com')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem('servicex-theme')
    if (savedTheme) setTheme(savedTheme)
    const savedSettings = localStorage.getItem('servicex-settings')
    if (savedSettings) {
      const settings = JSON.parse(savedSettings)
      setCommission(settings.commission || '10')
      setSupportEmail(settings.supportEmail || 'support@servicex.com')
    }
  }, [])

  const handleSaveSettings = () => {
    setLoading(true)
    setTimeout(() => {
      localStorage.setItem('servicex-theme', theme)
      localStorage.setItem('servicex-settings', JSON.stringify({
        commission,
        supportEmail,
      }))
      toast.success('Protocol parameters successfully synchronized.')
      setLoading(false)
    }, 1200)
  }

  const applyTheme = () => {
    localStorage.setItem('servicex-theme', theme)
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    toast.success(`Visual architecture switched to ${theme.toUpperCase()} mode.`)
  }

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">

      <div className="grid md:grid-cols-5 gap-12">

        {/* Navigation Rail */}
        <div className="md:col-span-2 space-y-6">
          <div className="glass-card p-8 rounded-[40px] border-white/5 bg-white/[0.01] space-y-8">
            <div className="space-y-2">
              <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Configuration Nodes</p>
              <h3 className="text-xl font-black text-white italic uppercase tracking-tight">Protocol Clusters</h3>
            </div>

            <div className="space-y-2">
              {[
                { label: 'Visual Architecture', icon: Palette, active: true },
                { label: 'Economic Parameters', icon: IndianRupee, active: false },
                { label: 'Communication Hooks', icon: Mail, active: false },
                { label: 'Security Protocols', icon: Lock, active: false },
              ].map((node, i) => (
                <div key={i} className={cn(
                  "flex items-center justify-between p-4 rounded-2xl transition-all cursor-pointer group",
                  node.active ? "bg-blue-500/10 border border-blue-500/20 text-blue-400" : "bg-white/[0.02] border border-white/5 text-white/40 hover:bg-white/[0.05]"
                )}>
                  <div className="flex items-center gap-4">
                    <node.icon className="w-4 h-4" />
                    <span className="text-[10px] font-black uppercase tracking-widest">{node.label}</span>
                  </div>
                  <ChevronRight className={cn("w-4 h-4 transition-transform group-hover:translate-x-1", node.active ? "opacity-100" : "opacity-0")} />
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-8 rounded-[40px] border-emerald-500/10 bg-emerald-500/[0.01] relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <ShieldCheck className="w-16 h-16 text-emerald-500" />
            </div>
            <div className="space-y-4 relative z-10">
              <div className="flex items-center gap-3">
                <Zap className="w-4 h-4 text-emerald-500" />
                <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">System Integrity</p>
              </div>
              <p className="text-xs font-bold text-white/40 leading-relaxed italic uppercase">
                All platform nodes verified and synchronized. No delta anomalies detected in current heartbeat.
              </p>
            </div>
          </div>
        </div>

        {/* Settings Terminal */}
        <div className="md:col-span-3 space-y-8">
          <div className="glass-card rounded-[50px] border-white/10 bg-white/[0.01] overflow-hidden shadow-2xl">
            <div className="p-10 border-b border-white/5 bg-white/[0.02] flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500">
                  <Settings className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Nexus Config</p>
                  <h3 className="text-xl font-black text-white italic uppercase tracking-tight">Active Parameters</h3>
                </div>
              </div>
              <Database className="w-5 h-5 text-white/10" />
            </div>

            <div className="p-10 space-y-10">
              {/* Theme Section */}
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <Palette className="w-4 h-4 text-blue-500/40" />
                  <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em]">Visual Layer Protocol</label>
                </div>
                <div className="flex gap-4">
                  <Select value={theme} onValueChange={setTheme}>
                    <SelectTrigger className="flex-1 h-14 bg-white/5 border-white/10 text-white rounded-2xl focus:ring-blue-500/20 font-black tracking-widest uppercase text-[10px] px-6">
                      <SelectValue placeholder="SELECT UI THEME..." />
                    </SelectTrigger>
                    <SelectContent className="bg-zinc-900 border-white/10 text-white rounded-xl">
                      <SelectItem value="light" className="focus:bg-white/5 focus:text-blue-400">
                        <div className="flex items-center gap-3"><Sun className="w-3.5 h-3.5" /> LIGHT_ARCH</div>
                      </SelectItem>
                      <SelectItem value="dark" className="focus:bg-white/5 focus:text-blue-400">
                        <div className="flex items-center gap-3"><Moon className="w-3.5 h-3.5" /> DARK_COVANCE</div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    onClick={applyTheme}
                    className="px-8 h-14 rounded-2xl bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-widest hover:border-blue-500/50 hover:text-blue-400 transition-all group"
                  >
                    <Sparkles className="w-4 h-4 mr-3 group-hover:rotate-12 transition-transform" />
                    DEPLOY
                  </Button>
                </div>
              </div>

              {/* Commission Section */}
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <IndianRupee className="w-4 h-4 text-emerald-500/40" />
                  <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em]">Platform Taxation Unit (%)</label>
                </div>
                <Input
                  type="number"
                  value={commission}
                  onChange={(e) => setCommission(e.target.value)}
                  min="0"
                  max="100"
                  className="h-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-emerald-500/50 transition-all font-black tracking-[0.4em] text-center text-lg px-6"
                />
              </div>

              {/* Support Section */}
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-blue-500/40" />
                  <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em]">Institutional Support Hook</label>
                </div>
                <Input
                  type="email"
                  value={supportEmail}
                  onChange={(e) => setSupportEmail(e.target.value)}
                  className="h-14 bg-white/5 border-white/10 text-white rounded-2xl focus:border-blue-500/50 transition-all font-bold tracking-widest uppercase text-[10px] px-6"
                  placeholder="ADMIN@SERVICEX.COM"
                />
              </div>

              <Button
                onClick={handleSaveSettings}
                className="w-full h-20 rounded-[28px] bg-blue-600 hover:bg-blue-500 text-black text-[12px] font-black uppercase tracking-[0.4em] shadow-2xl shadow-blue-600/20 group"
                disabled={loading}
              >
                {loading ? (
                  <Loader2 className="h-6 w-6 animate-spin" />
                ) : (
                  <>
                    <Save className="w-6 h-6 mr-4 group-hover:scale-110 transition-transform" />
                    Synchronize Global Protocols
                  </>
                )}
              </Button>
            </div>
          </div>

          <div className="glass-card p-8 rounded-[50px] border-white/5 bg-white/[0.01] relative overflow-hidden group">
            <div className="flex gap-6 items-start">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-white/20">
                <Info className="w-6 h-6" />
              </div>
              <div className="space-y-4">
                <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Legal Artifacts</p>
                <div className="space-y-2">
                  <p className="text-[9px] font-bold text-white/20 uppercase tracking-widest italic hover:text-white/40 transition-colors cursor-pointer">• TERMS_AND_CONDITIONS_REVISION_V4.2</p>
                  <p className="text-[9px] font-bold text-white/20 uppercase tracking-widest italic hover:text-white/40 transition-colors cursor-pointer">• PRIVACY_PROTOCOL_ENFORCED</p>
                  <p className="text-[9px] font-bold text-white/20 uppercase tracking-widest italic hover:text-white/40 transition-colors cursor-pointer">• INSTITUTIONAL_COMPLIANCE_STRATUM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
