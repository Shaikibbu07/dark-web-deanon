import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts'
import {
  Users,
  Wallet,
  Globe,
  Search,
  Shield,
  Activity,
  AlertTriangle,
  FileSearch,
  ArrowRight,
  Clock,
  Eye,
  Crosshair,
  Fingerprint,
  Zap,
  TrendingUp,
  MapPin,
  Cpu,
  Server,
  Database,
  Radio,
  Wifi,
  CheckCircle2,
  RefreshCw,
  Sliders,
} from 'lucide-react'

// 30-Day Timeline Data for Recharts Area Chart
const timelineData = [
  { date: 'Aug 03', scrapingSpikes: 240, walletTransfers: 1.2, stylometryScans: 12 },
  { date: 'Aug 06', scrapingSpikes: 380, walletTransfers: 2.8, stylometryScans: 18 },
  { date: 'Aug 09', scrapingSpikes: 290, walletTransfers: 1.5, stylometryScans: 15 },
  { date: 'Aug 12', scrapingSpikes: 620, walletTransfers: 4.9, stylometryScans: 28 },
  { date: 'Aug 15', scrapingSpikes: 450, walletTransfers: 3.1, stylometryScans: 22 },
  { date: 'Aug 18', scrapingSpikes: 890, walletTransfers: 8.4, stylometryScans: 45 },
  { date: 'Aug 21', scrapingSpikes: 510, walletTransfers: 2.9, stylometryScans: 31 },
  { date: 'Aug 24', scrapingSpikes: 1120, walletTransfers: 12.6, stylometryScans: 58 },
  { date: 'Aug 27', scrapingSpikes: 780, walletTransfers: 6.8, stylometryScans: 40 },
  { date: 'Aug 30', scrapingSpikes: 940, walletTransfers: 9.1, stylometryScans: 52 },
  { date: 'Sep 02', scrapingSpikes: 1280, walletTransfers: 14.5, stylometryScans: 64 },
]

// System Health HUD Status items
const systemNodes = [
  {
    name: 'Tor SOCKS5 Proxy',
    endpoint: '127.0.0.1:9050',
    status: 'ONLINE',
    ping: '14ms',
    detail: 'Circuit 3-Hop Active',
    color: 'text-cyber-green',
    bgColor: 'bg-cyber-green/10',
    borderColor: 'border-cyber-green/30',
    icon: Wifi,
  },
  {
    name: 'Neo4j Knowledge Graph',
    endpoint: 'bolt://localhost:7687',
    status: 'CONNECTED',
    ping: '22 Nodes, 20 Edges',
    detail: 'Cluster Sync 100%',
    color: 'text-cyber-cyan',
    bgColor: 'bg-cyber-cyan/10',
    borderColor: 'border-cyber-cyan/30',
    icon: Database,
  },
  {
    name: 'Stylometry Classifier',
    endpoint: 'NLP Neural Engine',
    status: '99.4% Accuracy',
    ping: 'Model v4.2 Active',
    detail: 'N-Gram Vector Matrix',
    color: 'text-cyber-purple',
    bgColor: 'bg-cyber-purple/10',
    borderColor: 'border-cyber-purple/30',
    icon: Cpu,
  },
  {
    name: 'Scraper Workers',
    endpoint: 'Distributed Tor Cluster',
    status: '12 Active Workers',
    ping: '1,420 pages/hr',
    detail: 'Zero Dropped Packets',
    color: 'text-cyber-orange',
    bgColor: 'bg-cyber-orange/10',
    borderColor: 'border-cyber-orange/30',
    icon: Server,
  },
]

const stats = [
  {
    label: 'Threat Actors Tracked',
    value: '7',
    change: '+2 this week',
    icon: Users,
    color: 'cyber-red',
    bgColor: 'bg-cyber-red/10',
    borderColor: 'border-cyber-red/30',
    textColor: 'text-cyber-red',
    neonClass: 'neon-glow-green',
    glowText: 'glow-text-green',
  },
  {
    label: 'Wallets Monitored',
    value: '23',
    change: '+5 this week',
    icon: Wallet,
    color: 'cyber-orange',
    bgColor: 'bg-cyber-orange/10',
    borderColor: 'border-cyber-orange/30',
    textColor: 'text-cyber-orange',
    neonClass: 'neon-glow-cyan',
    glowText: 'glow-text-cyan',
  },
  {
    label: 'Forums Scraped',
    value: '12',
    change: '3 active now',
    icon: Globe,
    color: 'cyber-cyan',
    bgColor: 'bg-cyber-cyan/10',
    borderColor: 'border-cyber-cyan/30',
    textColor: 'text-cyber-cyan',
    neonClass: 'neon-glow-green',
    glowText: 'glow-text-green',
  },
  {
    label: 'Active Investigations',
    value: '3',
    change: '1 critical',
    icon: Crosshair,
    color: 'cyber-green',
    bgColor: 'bg-cyber-green/10',
    borderColor: 'border-cyber-green/30',
    textColor: 'text-cyber-green',
    neonClass: 'neon-glow-cyan',
    glowText: 'glow-text-cyan',
  },
]

const recentActivity = [
  {
    id: 1,
    type: 'alert',
    icon: AlertTriangle,
    color: 'text-cyber-red',
    message: 'PhantomSilk detected new listing on DarkMarket Forum',
    time: '2 min ago',
    severity: 'critical',
  },
  {
    id: 2,
    type: 'match',
    icon: Fingerprint,
    color: 'text-cyber-green',
    message: 'Stylometry match: PhantomSilk ↔ Marcus Webb (94.2%)',
    time: '15 min ago',
    severity: 'high',
  },
  {
    id: 3,
    type: 'crypto',
    icon: Wallet,
    color: 'text-cyber-orange',
    message: 'Mixer activity detected: 2.5 BTC through 3 intermediate wallets',
    time: '1 hr ago',
    severity: 'high',
  },
  {
    id: 4,
    type: 'scrape',
    icon: Globe,
    color: 'text-cyber-cyan',
    message: 'BreachForums scrape complete: 142 new posts indexed',
    time: '2 hrs ago',
    severity: 'medium',
  },
  {
    id: 5,
    type: 'identity',
    icon: Eye,
    color: 'text-cyber-purple',
    message: 'New PGP key fingerprint linked to CryptoGh0st',
    time: '3 hrs ago',
    severity: 'medium',
  },
  {
    id: 6,
    type: 'scrape',
    icon: Search,
    color: 'text-cyber-cyan',
    message: 'Dread forum monitoring: SilkWorm_Admin posted vendor update',
    time: '5 hrs ago',
    severity: 'low',
  },
]

const threatLocations = [
  {
    id: 'loc-1',
    name: 'Marcus Webb (User_B)',
    location: 'Seattle, USA',
    timezone: 'UTC-5 (PST)',
    coords: { x: 22, y: 32 },
    latLon: '47.6062° N, 122.3321° W',
    status: 'De-Anonymized Target',
    confidence: '94.2% Stylometry Match',
    actor: 'PhantomSilk',
    color: '#00ff41',
  },
  {
    id: 'loc-2',
    name: 'Alex Kovalev (User_C)',
    location: 'Eastern Europe (Kyiv)',
    timezone: 'UTC+3 (EEST)',
    coords: { x: 58, y: 30 },
    latLon: '50.4501° N, 30.5234° E',
    status: 'High Priority POI',
    confidence: '87.4% Stylometry Match',
    actor: 'CryptoGh0st / ALPHV',
    color: '#ffb700',
  },
  {
    id: 'loc-3',
    name: 'PhantomSilk Tor Proxy Node',
    location: 'Frankfurt, Germany',
    timezone: 'UTC+1 (CET)',
    coords: { x: 48, y: 28 },
    latLon: '50.1109° N, 8.6821° E',
    status: 'Tor Guard Relays Active',
    confidence: 'Rerouted Exit Hop',
    actor: 'PhantomSilk',
    color: '#ff0055',
  },
  {
    id: 'loc-4',
    name: 'CryptoGh0st Botnet Hub',
    location: 'Southeast Asia (Singapore)',
    timezone: 'UTC+8 (SGT)',
    coords: { x: 78, y: 52 },
    latLon: '1.3521° N, 103.8198° E',
    status: 'Darknet Server Origin',
    confidence: 'Cryptographic Witness',
    actor: 'CryptoGh0st',
    color: '#00d4ff',
  },
  {
    id: 'loc-5',
    name: 'SilkWorm Market Admin',
    location: 'Zurich, Switzerland',
    timezone: 'UTC+1 (CET)',
    coords: { x: 51, y: 35 },
    latLon: '47.3769° N, 8.5417° E',
    status: 'Escrow Key Signer',
    confidence: 'Under Active Surveillance',
    actor: 'SilkWorm_Admin',
    color: '#b000ff',
  },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const item = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0 },
}

export default function Dashboard() {
  const navigate = useNavigate()
  const [selectedLoc, setSelectedLoc] = useState(threatLocations[0])
  const [radarAngle, setRadarAngle] = useState(0)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [lastUpdate, setLastUpdate] = useState(new Date().toLocaleTimeString())

  // Animated Radar Sweep Loop
  useEffect(() => {
    const interval = setInterval(() => {
      setRadarAngle((prev) => (prev + 3) % 360)
    }, 40)
    return () => clearInterval(interval)
  }, [])

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => {
      setLastUpdate(new Date().toLocaleTimeString())
      setIsRefreshing(false)
    }, 800)
  }

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Top Header & Live Indicator */}
      <motion.div variants={item} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Activity className="w-7 h-7 text-cyber-green animate-pulse" />
            Operations Center & Threat Intelligence HUD
          </h1>
          <p className="text-gray-400 text-sm mt-1 font-mono">
            Real-time dark web scraping metrics, stylometric correlation & geographic tracking
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleRefresh}
            className="p-2 cyber-card hover:border-cyber-green/50 text-gray-300 hover:text-cyber-green transition-colors rounded-lg flex items-center gap-1.5 text-xs font-mono"
            title="Refresh Intelligence Data"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-cyber-green' : ''}`} />
            Refresh
          </button>
          <div className="flex items-center gap-2 text-xs text-gray-400 bg-dark-card border border-dark-border px-3 py-1.5 rounded-lg font-mono">
            <div className="w-2 h-2 rounded-full bg-cyber-green pulse-dot" />
            <span className="text-cyber-green font-bold">SYSTEM ONLINE</span>
            <span className="text-gray-500 ml-1">Updated: {lastUpdate}</span>
          </div>
        </div>
      </motion.div>

      {/* System Health & Node Status HUD Panel */}
      <motion.div variants={item} className="cyber-card p-4 bg-[#080d1a] border-cyber-green/30">
        <div className="flex items-center justify-between mb-3 border-b border-dark-border pb-2">
          <h2 className="text-xs font-bold text-cyber-green uppercase tracking-wider font-mono flex items-center gap-2">
            <Radio className="w-4 h-4 text-cyber-green animate-pulse" />
            System Health & Node Status HUD
          </h2>
          <span className="text-[11px] font-mono text-gray-400">4 Active Infrastructure Services</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {systemNodes.map((node, idx) => {
            const Icon = node.icon
            return (
              <div
                key={idx}
                className={`bg-[#050811] p-3.5 rounded-lg border ${node.borderColor} space-y-1.5 relative overflow-hidden group hover:border-cyber-green/60 transition-all`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon className={`w-4 h-4 ${node.color}`} />
                    <span className="text-xs font-bold text-white font-mono">{node.name}</span>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-cyber-green pulse-dot" />
                </div>

                <div className="flex items-baseline justify-between pt-1">
                  <span className={`text-sm font-bold font-mono ${node.color}`}>{node.status}</span>
                  <span className="text-[10px] text-gray-400 font-mono">{node.ping}</span>
                </div>

                <div className="flex justify-between items-center text-[10px] text-gray-500 font-mono pt-1 border-t border-dark-border/50">
                  <span>{node.endpoint}</span>
                  <span className="text-gray-400">{node.detail}</span>
                </div>
              </div>
            )
          })}
        </div>
      </motion.div>

      {/* High-Contrast Glowing Stats Cards with Neon Glow Borders */}
      <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <div
              key={idx}
              className={`cyber-card p-5 bg-[#090e1a]/95 border-2 rounded-xl transition-all duration-300 ${stat.neonClass} relative overflow-hidden group hover:scale-[1.02] shadow-2xl`}
            >
              <div className="flex items-start justify-between relative z-10">
                <div>
                  <p className="text-xs text-gray-300 font-bold uppercase tracking-wider mb-1 font-mono">
                    {stat.label}
                  </p>
                  <p className={`text-3xl font-black font-mono ${stat.textColor} ${stat.glowText}`}>
                    {stat.value}
                  </p>
                  <p className="text-xs text-gray-400 mt-2 flex items-center gap-1 font-mono">
                    <TrendingUp className="w-3 h-3 text-cyber-green animate-pulse" />
                    {stat.change}
                  </p>
                </div>
                <div className={`${stat.bgColor} p-3 rounded-xl border border-white/20 shadow-lg`}>
                  <Icon className={`w-6 h-6 ${stat.textColor}`} />
                </div>
              </div>
              <div className="absolute -right-6 -bottom-6 w-20 h-20 bg-white/5 rounded-full blur-xl group-hover:bg-white/10 transition-all pointer-events-none" />
            </div>
          )
        })}
      </motion.div>

      {/* Recharts Threat Activity Timeline & Quick Actions Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recharts Area Chart: 30-Day Scraping Spikes & Wallet Transfers */}
        <motion.div variants={item} className="lg:col-span-2 cyber-card p-5 bg-[#070b16] border-cyber-green/30 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-dark-border pb-3">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2 font-mono">
                <TrendingUp className="w-5 h-5 text-cyber-cyan" />
                Threat Activity Timeline (Past 30 Days)
              </h2>
              <p className="text-xs text-gray-400 font-mono mt-0.5">
                Correlation between forum scraping spikes & cryptocurrency wallet transaction volume
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan text-xs font-mono font-bold">
                1,280 Posts Scraped / Day Peak
              </span>
            </div>
          </div>

          {/* Area Chart Component */}
          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timelineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorScrape" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#00d4ff" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="colorWallet" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ffb700" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#ffb700" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="colorStylo" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00ff41" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#00ff41" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="date" stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'JetBrains Mono' }} />
                <YAxis stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'JetBrains Mono' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#070b15',
                    borderColor: '#1e293b',
                    borderRadius: '8px',
                    fontSize: '12px',
                    fontFamily: 'JetBrains Mono',
                    color: '#fff',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px', fontFamily: 'JetBrains Mono', paddingTop: '10px' }} />
                <Area
                  type="monotone"
                  dataKey="scrapingSpikes"
                  name="Scraped Posts Indexed"
                  stroke="#00d4ff"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorScrape)"
                />
                <Area
                  type="monotone"
                  dataKey="walletTransfers"
                  name="Crypto Volume (BTC)"
                  stroke="#ffb700"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorWallet)"
                />
                <Area
                  type="monotone"
                  dataKey="stylometryScans"
                  name="Stylometry Scans"
                  stroke="#00ff41"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorStylo)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Threat Level & Quick Actions */}
        <motion.div variants={item} className="space-y-6">
          {/* Threat Level Gauge */}
          <div className="cyber-card p-5 bg-[#070b16] border-cyber-red/30">
            <h2 className="text-base font-bold text-white flex items-center gap-2 mb-3 font-mono">
              <Shield className="w-5 h-5 text-cyber-red" />
              NTRO Threat Level Index
            </h2>
            <div className="text-center py-2">
              <div className="relative inline-flex items-center justify-center">
                <svg className="w-36 h-36" viewBox="0 0 120 120">
                  <path
                    d="M 20 90 A 50 50 0 1 1 100 90"
                    fill="none"
                    stroke="#1e293b"
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 20 90 A 50 50 0 1 1 100 90"
                    fill="none"
                    stroke="url(#threatGradient)"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray="235"
                    strokeDashoffset="55"
                  />
                  <defs>
                    <linearGradient id="threatGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#00ff41" />
                      <stop offset="50%" stopColor="#fbbf24" />
                      <stop offset="100%" stopColor="#ff0040" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute text-center">
                  <p className="text-3xl font-bold font-mono text-cyber-red glow-text-red">HIGH</p>
                  <p className="text-xs text-gray-400 mt-0.5 font-mono">8.4 / 10 Threat Index</p>
                </div>
              </div>
            </div>
            <div className="flex justify-between text-xs font-mono text-gray-400 mt-1 px-2 border-t border-dark-border pt-2">
              <span>Low</span>
              <span>Medium</span>
              <span className="text-cyber-yellow font-bold">High</span>
              <span className="text-cyber-red font-bold">Critical</span>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="cyber-card p-5 bg-[#070b16] border-cyber-green/30">
            <h2 className="text-base font-bold text-white flex items-center gap-2 mb-4 font-mono">
              <Zap className="w-5 h-5 text-cyber-yellow" />
              Quick Action Shortcuts
            </h2>
            <div className="space-y-2.5 font-mono">
              <button
                onClick={() => navigate('/investigation')}
                className="w-full cyber-btn cyber-btn-green flex items-center justify-between text-xs py-2.5"
              >
                <span className="flex items-center gap-2 font-bold">
                  <Search className="w-4 h-4" />
                  Investigation Graph Board
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate('/scraper')}
                className="w-full cyber-btn cyber-btn-cyan flex items-center justify-between text-xs py-2.5"
              >
                <span className="flex items-center gap-2 font-bold">
                  <Globe className="w-4 h-4" />
                  Launch OSINT Dark Scraper
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate('/stylometry')}
                className="w-full cyber-btn cyber-btn-purple flex items-center justify-between text-xs py-2.5"
              >
                <span className="flex items-center gap-2 font-bold">
                  <Fingerprint className="w-4 h-4 text-cyber-purple" />
                  Run Stylometry Visualizer
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Cyber Threat Activity Radar & Geo-Location Map Component */}
      <motion.div variants={item} className="cyber-card p-5 bg-[#060913] border-cyber-green/30 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-dark-border pb-3">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2 font-mono">
              <Radio className="w-5 h-5 text-cyber-green animate-spin" style={{ animationDuration: '6s' }} />
              Cyber Threat Activity Radar & Geo-Location Origin Map
            </h2>
            <p className="text-xs text-gray-400 font-mono mt-0.5">
              Geolocation of de-anonymized threat actor origins & Tor exit node proxies
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="px-2.5 py-1 rounded bg-cyber-green/10 text-cyber-green border border-cyber-green/40 font-bold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cyber-green animate-ping" />
              RADAR SWEEP ACTIVE
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map View with SVG Radar Sweep & Glowing Connection Beams */}
          <div className="lg:col-span-2 relative w-full h-80 bg-[#04060d] rounded-xl border-2 border-cyber-green/40 overflow-hidden shadow-2xl">
            {/* World Map SVG & Glowing Connection Beams */}
            <svg viewBox="0 0 100 65" className="w-full h-full absolute inset-0 z-0">
              <defs>
                <linearGradient id="beamGradGreenCyan" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#00ff41" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#00d4ff" stopOpacity="0.9" />
                </linearGradient>
                <linearGradient id="beamGradRedPurple" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ff0055" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#b000ff" stopOpacity="0.9" />
                </linearGradient>
                <linearGradient id="beamGradCyanYellow" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#ffb700" stopOpacity="0.9" />
                </linearGradient>
                <filter id="neonBeamGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="0.6" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* World Continent Base Map SVG */}
              <g className="opacity-30">
                {/* North America */}
                <path d="M10,12 L32,8 L36,18 L30,34 L22,38 L12,34 L8,24 Z" fill="#1e293b" stroke="#00ff41" strokeWidth="0.2" />
                {/* South America */}
                <path d="M24,40 L32,38 L36,48 L32,60 L26,64 L20,56 L22,46 Z" fill="#1e293b" stroke="#00ff41" strokeWidth="0.2" />
                {/* Europe */}
                <path d="M42,10 L56,8 L60,16 L54,24 L46,26 L40,20 Z" fill="#1e293b" stroke="#00ff41" strokeWidth="0.2" />
                {/* Africa */}
                <path d="M42,28 L56,26 L60,34 L56,54 L48,58 L40,48 L42,36 Z" fill="#1e293b" stroke="#00ff41" strokeWidth="0.2" />
                {/* Asia */}
                <path d="M58,8 L84,6 L90,16 L86,28 L76,34 L66,30 L58,20 Z" fill="#1e293b" stroke="#00ff41" strokeWidth="0.2" />
                {/* Australia */}
                <path d="M76,46 L88,42 L92,50 L86,56 L78,54 Z" fill="#1e293b" stroke="#00ff41" strokeWidth="0.2" />
              </g>

              {/* Glowing Tactical Connection Beams between Nodes */}
              {/* Seattle (22,32) -> Frankfurt (48,28) */}
              <line
                x1="22"
                y1="32"
                x2="48"
                y2="28"
                stroke="url(#beamGradGreenCyan)"
                strokeWidth="0.6"
                filter="url(#neonBeamGlow)"
                className="animate-beam-flow"
              />
              {/* Frankfurt (48,28) -> Kyiv (58,30) */}
              <line
                x1="48"
                y1="28"
                x2="58"
                y2="30"
                stroke="url(#beamGradRedPurple)"
                strokeWidth="0.6"
                filter="url(#neonBeamGlow)"
                className="animate-beam-flow"
              />
              {/* Frankfurt (48,28) -> Zurich (51,35) */}
              <line
                x1="48"
                y1="28"
                x2="51"
                y2="35"
                stroke="url(#beamGradGreenCyan)"
                strokeWidth="0.5"
                filter="url(#neonBeamGlow)"
                className="animate-beam-flow"
              />
              {/* Zurich (51,35) -> Singapore (78,52) */}
              <line
                x1="51"
                y1="35"
                x2="78"
                y2="52"
                stroke="url(#beamGradCyanYellow)"
                strokeWidth="0.6"
                filter="url(#neonBeamGlow)"
                className="animate-beam-flow"
              />
            </svg>

            {/* Radar Scan Circle & Sweeping Line */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
              <div
                className="w-[280px] h-[280px] rounded-full border border-cyber-green/30 relative"
                style={{
                  background: 'radial-gradient(circle, rgba(0, 255, 65, 0.05) 0%, transparent 70%)',
                }}
              >
                {/* Radar Grid Circles */}
                <div className="absolute inset-8 rounded-full border border-cyber-green/20" />
                <div className="absolute inset-16 rounded-full border border-cyber-green/15" />
                <div className="absolute top-1/2 left-0 w-full h-px bg-cyber-green/30" />
                <div className="absolute left-1/2 top-0 w-px h-full bg-cyber-green/30" />

                {/* Rotating Sweep Line with Neon Beam */}
                <div
                  className="absolute top-1/2 left-1/2 w-1/2 h-0.5 origin-left"
                  style={{
                    transform: `rotate(${radarAngle}deg)`,
                    background: 'linear-gradient(90deg, rgba(0, 255, 65, 1), rgba(0, 212, 255, 0.8), transparent)',
                    boxShadow: '0 0 20px #00ff41, 0 0 40px #00d4ff',
                  }}
                />
              </div>
            </div>

            {/* Interactive Threat Location Pins with Vibrant Pulsing Neon Node Rings */}
            {threatLocations.map((loc) => {
              const isSelected = selectedLoc.id === loc.id
              return (
                <div
                  key={loc.id}
                  onClick={() => setSelectedLoc(loc)}
                  className="absolute cursor-pointer group transform -translate-x-1/2 -translate-y-1/2 transition-transform hover:scale-125 z-20"
                  style={{ left: `${loc.coords.x}%`, top: `${loc.coords.y}%` }}
                >
                  <div className="relative flex items-center justify-center">
                    {/* Outer Pulsing Neon Ping Ring */}
                    <div
                      className="absolute w-7 h-7 rounded-full animate-ping opacity-75"
                      style={{
                        backgroundColor: loc.color,
                        filter: `drop-shadow(0 0 10px ${loc.color})`,
                      }}
                    />
                    {/* Inner Pulsing Neon Border Ring */}
                    <div
                      className="absolute w-5 h-5 rounded-full border-2 animate-pulse"
                      style={{
                        borderColor: loc.color,
                        boxShadow: `0 0 14px ${loc.color}, inset 0 0 6px ${loc.color}`,
                      }}
                    />
                    {/* Center Core Node Pin */}
                    <div
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${
                        isSelected ? 'scale-125 ring-4 ring-cyber-green/60' : ''
                      }`}
                      style={{
                        backgroundColor: loc.color,
                        borderColor: '#ffffff',
                        boxShadow: `0 0 12px ${loc.color}, 0 0 24px ${loc.color}`,
                      }}
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    </div>

                    {/* Tooltip on Hover */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block bg-[#0a0f1d] border-2 border-cyber-green/60 rounded-xl p-2.5 whitespace-nowrap shadow-[0_0_20px_rgba(0,255,65,0.4)] z-30 font-mono text-xs">
                      <p className="text-white font-bold">{loc.name}</p>
                      <p className="text-gray-400 text-[10px]">{loc.location} &bull; {loc.timezone}</p>
                      <p className="text-cyber-green font-bold text-[10px]">{loc.confidence}</p>
                    </div>
                  </div>
                </div>
              )
            })}

            {/* Grid Scanline Overlay */}
            <div
              className="absolute inset-0 pointer-events-none opacity-10"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(0, 255, 65, 0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 65, 0.4) 1px, transparent 1px)',
                backgroundSize: '24px 24px',
              }}
            />
          </div>

          {/* Selected Location Dossier Inspection Panel */}
          <div className="bg-[#040711] p-4 rounded-xl border border-cyber-green/30 flex flex-col justify-between font-mono text-xs space-y-3 shadow-inner">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-dark-border pb-2">
                <span className="text-cyber-green font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-cyber-green" />
                  Origin Dossier Inspector
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] bg-cyber-green/10 text-cyber-green border border-cyber-green/30 font-bold">
                  {selectedLoc.status}
                </span>
              </div>

              <div>
                <p className="text-base font-bold text-white">{selectedLoc.name}</p>
                <p className="text-gray-400 text-xs mt-0.5">{selectedLoc.location} &bull; Timezone: {selectedLoc.timezone}</p>
              </div>

              <div className="space-y-2 bg-[#080d1a] p-3 rounded-lg border border-dark-border">
                <div className="flex justify-between">
                  <span className="text-gray-400 uppercase text-[10px]">Coordinates:</span>
                  <span className="text-cyber-cyan font-bold">{selectedLoc.latLon}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400 uppercase text-[10px]">Associated Actor:</span>
                  <span className="text-cyber-red font-bold">{selectedLoc.actor}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400 uppercase text-[10px]">Forensic Match:</span>
                  <span className="text-cyber-green font-bold">{selectedLoc.confidence}</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-dark-border">
              <button
                onClick={() => navigate('/investigation')}
                className="w-full cyber-btn cyber-btn-green py-2 text-xs font-bold flex items-center justify-center gap-2"
              >
                <Crosshair className="w-3.5 h-3.5" />
                Track Entity on Graph Board
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Recent Activity Feed */}
      <motion.div variants={item} className="cyber-card p-5 bg-[#070b16] border-cyber-green/30">
        <div className="flex items-center justify-between mb-4 border-b border-dark-border pb-3">
          <h2 className="text-base font-bold text-white flex items-center gap-2 font-mono">
            <Clock className="w-5 h-5 text-cyber-cyan" />
            Live Threat Stream & Event Log
          </h2>
          <span className="text-xs text-cyber-green font-mono font-bold bg-cyber-green/10 px-2.5 py-1 rounded border border-cyber-green/30">
            STREAM ACTIVE
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {recentActivity.map((event) => {
            const Icon = event.icon
            return (
              <div
                key={event.id}
                className="flex items-start gap-3 p-3 bg-[#040711] rounded-lg border border-dark-border hover:border-cyber-green/40 transition-colors group cursor-pointer"
              >
                <div className="mt-0.5">
                  <Icon className={`w-4 h-4 ${event.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-200 group-hover:text-white transition-colors font-mono">
                    {event.message}
                  </p>
                  <p className="text-[10px] text-gray-500 mt-1 font-mono">
                    {event.time}
                  </p>
                </div>
                <span
                  className={`badge ${
                    event.severity === 'critical'
                      ? 'badge-critical'
                      : event.severity === 'high'
                      ? 'badge-high'
                      : event.severity === 'medium'
                      ? 'badge-medium'
                      : 'badge-low'
                  }`}
                >
                  {event.severity}
                </span>
              </div>
            )
          })}
        </div>
      </motion.div>
    </motion.div>
  )
}
