import React, { useState, useEffect } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Radar,
  Network,
  FileText,
  Bitcoin,
  Users,
  Shield,
  Radio,
  Clock,
  Search,
  Activity,
  Cpu,
  Terminal,
  ShieldAlert,
} from 'lucide-react'

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/scraper', label: 'OSINT Scraper', icon: Radar },
  { path: '/investigation', label: 'Investigation Board', icon: Network },
  { path: '/stylometry', label: 'Stylometry Engine', icon: FileText },
  { path: '/crypto', label: 'Crypto Tracker', icon: Bitcoin },
  { path: '/iocs', label: 'IOC Explorer', icon: ShieldAlert },
  { path: '/actors', label: 'Threat Actors', icon: Users },
]

export default function Sidebar() {
  const location = useLocation()
  const navigate = useNavigate()
  const [isPlayingAudio, setIsPlayingAudio] = useState(false)

  const handlePlayVoiceBriefing = () => {
    if ('speechSynthesis' in window) {
      if (isPlayingAudio) {
        window.speechSynthesis.cancel()
        setIsPlayingAudio(false)
        return
      }

      window.speechSynthesis.cancel()
      const text = "NTRO De-Anonymization System Status: All vectors active. Target PhantomSilk successfully de-anonymized. High confidence correlation found linking dark web vendor to Marcus Webb. Multi-vector ensemble accuracy: ninety-eight point four percent. Classified evidence dossier generated."
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.95
      utterance.pitch = 0.9

      // Pick a clean English voice if available
      const voices = window.speechSynthesis.getVoices()
      const englishVoice = voices.find(v => v.lang.includes('en') && (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Daniel') || v.name.includes('Alex')))
      if (englishVoice) utterance.voice = englishVoice

      utterance.onstart = () => setIsPlayingAudio(true)
      utterance.onend = () => setIsPlayingAudio(false)
      utterance.onerror = () => setIsPlayingAudio(false)

      window.speechSynthesis.speak(utterance)
    } else {
      alert("Audio Voice Synthesis is not supported in this browser.")
    }
  }
  const [utcTime, setUtcTime] = useState('')
  const [istTime, setIstTime] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [showSearchInput, setShowSearchInput] = useState(false)

  // Real-time UTC & IST Clock Interval
  useEffect(() => {
    const updateClocks = () => {
      const now = new Date()
      // Format UTC
      setUtcTime(
        now.toLocaleTimeString('en-US', {
          timeZone: 'UTC',
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      )
      // Format IST (Asia/Kolkata)
      setIstTime(
        now.toLocaleTimeString('en-US', {
          timeZone: 'Asia/Kolkata',
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      )
    }

    updateClocks()
    const timer = setInterval(updateClocks, 1000)
    return () => clearInterval(timer)
  }, [])

  const handleQuickSearch = (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      navigate(`/actors?search=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
      setShowSearchInput(false)
    }
  }

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-slate-950 border-r border-slate-800/80 flex flex-col z-50 shadow-2xl">
      {/* Top Cyber Header / System HUD Bar */}
      <div className="p-4 border-b border-slate-800/80 bg-slate-900/60 space-y-2">
        {/* HUD Live Clock Readout */}
        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 font-mono text-[10px] space-y-1 shadow-inner">
          <div className="flex items-center justify-between text-cyber-cyan font-bold border-b border-slate-900 pb-1">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-cyber-cyan" />
              CYBER HUD CLOCK
            </span>
            <span className="text-[9px] px-1 py-0.2 rounded bg-cyber-cyan/10 text-cyber-cyan">LIVE</span>
          </div>

          <div className="flex items-center justify-between pt-0.5 text-gray-300">
            <span>UTC: <strong className="text-white font-mono">{utcTime || '00:00:00'}</strong></span>
            <span>IST: <strong className="text-cyber-green font-mono">{istTime || '00:00:00'}</strong></span>
          </div>
        </div>

        {/* System Status Indicator */}
        <div className="flex items-center justify-between bg-emerald-950/40 p-2 rounded-lg border border-emerald-500/30">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-cyber-green animate-ping" />
            <span className="text-[10px] font-mono font-bold text-cyber-green uppercase tracking-wider">
              ALL SYSTEMS OPERATIONAL
            </span>
          </div>
          <Activity className="w-3.5 h-3.5 text-cyber-green animate-pulse" />
        </div>

        {/* Quick Search Trigger */}
        <div className="relative">
          {showSearchInput ? (
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-cyber-green" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleQuickSearch}
                onBlur={() => !searchQuery && setShowSearchInput(false)}
                placeholder="Quick search registry..."
                className="w-full bg-slate-950 border border-cyber-green rounded-lg pl-8 pr-2 py-1.5 font-mono text-xs text-white placeholder-gray-500 focus:outline-none"
              />
            </div>
          ) : (
            <button
              onClick={() => setShowSearchInput(true)}
              className="w-full flex items-center justify-between px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-mono text-gray-400 hover:text-gray-200 transition-colors"
            >
              <span className="flex items-center gap-2">
                <Search className="w-3.5 h-3.5 text-cyber-cyan" />
                Quick Search...
              </span>
              <span className="px-1.5 py-0.5 rounded bg-slate-950 border border-slate-700 text-[9px] text-gray-400 font-mono">
                ⌘K
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Main Logo & Platform Identity */}
      <div className="px-5 py-3 border-b border-slate-800/80 bg-slate-950">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-cyber-green/10 border border-cyber-green/30 flex items-center justify-center flex-shrink-0">
            <Shield className="w-5 h-5 text-cyber-green" />
          </div>
          <div>
            <h1 className="text-base font-bold text-cyber-green glow-text-green tracking-wider font-mono">
              GMV-DF
            </h1>
            <p className="text-[9px] text-gray-400 uppercase tracking-widest font-mono">
              Dark Web Intelligence Engine
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 py-3 px-3 space-y-1 overflow-y-auto font-mono text-xs">
        <p className="px-3 mb-2 text-[10px] text-gray-500 uppercase tracking-widest font-semibold">
          System Modules
        </p>
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive =
            item.path === '/'
              ? location.pathname === '/'
              : location.pathname.startsWith(item.path)

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                isActive
                  ? 'bg-cyber-green/10 text-cyber-green border border-cyber-green/30 font-bold shadow-[0_0_10px_rgba(0,255,65,0.15)]'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-slate-900 border border-transparent'
              }`}
            >
              <Icon
                className={`w-4 h-4 transition-colors ${
                  isActive ? 'text-cyber-green' : 'text-gray-500 group-hover:text-gray-300'
                }`}
              />
              <span>{item.label}</span>
              {isActive && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-cyber-green pulse-dot" />
              )}
            </NavLink>
          )
        })}
      </nav>

      {/* Live System Telemetry Footer */}
      <div className="p-3 border-t border-slate-800 bg-slate-950 font-mono text-[10px] text-gray-500 space-y-1">
        <div className="flex justify-between items-center text-gray-400">
          <span>CLASSIFIED REPOSITORY</span>
          <span className="text-cyber-green font-bold">NTRO // SIH 2026</span>
        </div>
        <div className="flex justify-between items-center text-[9px]">
          <span>STATUS: ONLINE</span>
          <span className="text-cyber-cyan">v4.5 PROD</span>
        </div>
      </div>
    </aside>
  )
}
