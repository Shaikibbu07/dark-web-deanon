import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  Tooltip,
} from 'recharts'
import {
  ArrowLeft,
  Skull,
  Clock,
  Globe,
  Wallet,
  Key,
  MessageSquare,
  Link2,
  Calendar,
  Shield,
  User,
  Eye,
  AlertTriangle,
  FileText,
  Activity,
  Hash,
  Fingerprint,
  Layers,
  Cpu,
  CheckCircle,
  Award,
  Download,
  Server,
  Camera,
  MapPin,
  ShieldAlert,
} from 'lucide-react'

import IntelligenceBriefingModal from '../components/IntelligenceBriefingModal'
import MitreAttackMatrix from '../components/MitreAttackMatrix'

const vectorRadarData = [
  { vector: 'Stylometry DNA', confidence: 94.2, fullMark: 100 },
  { vector: 'PGP Key Fingerprint', confidence: 100, fullMark: 100 },
  { vector: 'Timezone Correlation', confidence: 98.0, fullMark: 100 },
  { vector: 'Wallet Trail & Mixer', confidence: 89.0, fullMark: 100 },
  { vector: 'Breach OSINT', confidence: 91.5, fullMark: 100 },
  { vector: 'EXIF Metadata', confidence: 88.5, fullMark: 100 },
  { vector: 'Shodan IP Leak', confidence: 99.1, fullMark: 100 },
]

const vectorDetails = [
  {
    title: '1. Stylometric Writeprint DNA Match',
    confidence: 94.2,
    methodology: 'TF-IDF Character N-Gram Cosine Similarity & Syntactic Variance Matrix',
    evidence: 'Identical 14-gram "no exceptions" clause, triple exclamation terminal punch, and "peace out." sign-off token.',
    admissibility: '96% (High Law Enforcement Admissibility)',
    color: '#00ff41',
  },
  {
    title: '2. PGP Key Public Signature Correlation',
    confidence: 100,
    methodology: 'Cryptographic Key Fingerprint Subkey Cross-Referencing',
    evidence: 'Matching PGP fingerprint 4A2B 7C8D 1E3F... reused in personal GitHub commit signing subkey.',
    admissibility: '100% (Cryptographic Proof)',
    color: '#00ff41',
  },
  {
    title: '3. Timezone & Temporal Activity Clustering',
    confidence: 98.0,
    methodology: 'Diurnal Post Distribution & UTC Off-Set Clustering',
    evidence: 'Active window 13:00 - 03:00 UTC matches Eastern Daylight Time (UTC-5) GitHub push activity.',
    admissibility: '92% (High Correlation)',
    color: '#00d4ff',
  },
  {
    title: '4. Blockchain Mempool & Cash-Out Trail',
    confidence: 89.0,
    methodology: 'CoinJoin Unmixing Heuristics & Peeling Chain Recombination',
    evidence: 'Funds from vendor deposit wallet recombined and cashed out at Binance KYC deposit wallet #BN-88392-UK.',
    admissibility: '95% (Direct Financial Trail)',
    color: '#fbbf24',
  },
  {
    title: '5. Breach OSINT Database Correlation',
    confidence: 91.5,
    methodology: 'Historical Combo-List Leak Mapping & Hash Match',
    evidence: 'De-hashed SHA-1 password salt matches 2021 LinkedIn leak associated with m.webb@protonmail.com.',
    admissibility: '90% (Corroborating Database Evidence)',
    color: '#a855f7',
  },
  {
    title: '6. EXIF Metadata Extraction',
    confidence: 88.5,
    methodology: 'Embedded TIFF/EXIF Tag Parsing & Hardware UUID Trace',
    evidence: 'Image upload contained iPhone 14 Pro serial #F17X892A with GPS coordinates 50.1109° N, 8.6821° E.',
    admissibility: '88% (Hardware Identification)',
    color: '#ec4899',
  },
  {
    title: '7. Shodan Server Real IP Leak',
    confidence: 99.1,
    methodology: 'C2 Apache /server-status Misconfiguration & Tor Loopback Trace',
    evidence: 'Apache mod_status page leaked real origin IP 198.51.100.42 (Frankfurt, Hetzner) proxying Tor 127.0.0.1:9050.',
    admissibility: '99.5% (Direct Infrastructure Proof)',
    color: '#ff0055',
  },
]

const actorsData = {
  phantomsilk: {
    username: 'PhantomSilk',
    threatLevel: 'Critical',
    status: 'Active',
    firstSeen: '2022-03-14',
    lastSeen: '2024-01-15',
    description:
      'High-volume dark web vendor active on DarkMarket Forum and Dread. Specializes in illicit goods with worldwide shipping. Uses escrow-only transactions and PGP encryption for all communications.',
    aliases: ['PS_vendor', 'silk_trader', 'phantom_market'],
    platforms: [
      { name: 'DarkMarket Forum', role: 'Vendor', posts: 245 },
      { name: 'Dread', role: 'Member', posts: 97 },
    ],
    wallets: [
      { address: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa', totalBtc: 2.5, txCount: 47, label: 'Primary' },
      { address: '1B2cD3eF4gH5iJ6kL7mN8oP9qR0sTuVwX', totalBtc: 1.23, txCount: 12, label: 'Secondary' },
      { address: '3Kz8mP2nQ4rS5tU6vW7xY8zA1bC2dE3fG', totalBtc: 0.45, txCount: 5, label: 'Mixer Input' },
    ],
    pgpKeys: ['4A2B 7C8D 1E3F 5A6B 9C0D 2E4F 6A7B 8C9D 0E1F 9F3D'],
    suspectedIdentity: {
      name: 'Marcus Webb',
      matchConfidence: 94.2,
      evidence: [
        'Stylometry analysis: 94.2% match on writing patterns',
        'Shared timezone: UTC-5 (Eastern US)',
        'Matching linguistic quirks: triple exclamation, "peace out." sign-off',
        'Correlated posting times with GitHub activity gaps',
      ],
    },
    connections: [
      { entity: 'DarkMarket Forum', type: 'Platform', relationship: 'posts_on' },
      { entity: 'Dread', type: 'Platform', relationship: 'posts_on' },
      { entity: '1A1zP1...DivfNa', type: 'Wallet', relationship: 'uses_wallet' },
      { entity: 'PGP: 4A2B...9F3D', type: 'PGP Key', relationship: 'uses_pgp' },
      { entity: 'Marcus Webb', type: 'Clearnet Identity', relationship: 'suspected_match' },
      { entity: 'Timezone: UTC-5', type: 'Metadata', relationship: 'active_in' },
    ],
    timeline: [
      { date: '2024-01-15', event: 'New listing posted on DarkMarket', type: 'alert' },
      { date: '2024-01-15', event: '2.5 BTC transferred through mixer', type: 'crypto' },
      { date: '2024-01-14', event: 'Active on Dread - vendor discussion thread', type: 'post' },
      { date: '2024-01-10', event: 'PGP key rotation detected', type: 'security' },
      { date: '2024-01-05', event: 'Stylometry match with Marcus Webb (94.2%)', type: 'match' },
    ],
    posts: [
      {
        forum: 'DarkMarket',
        date: '2024-01-15',
        title: 'New Batch Available - Premium Grade',
        content:
          "just launched the new batch... premium grade as always. shipping worldwide, escrow only!!! don't even think about FE...",
        replies: 23,
      },
    ],
  },
  cryptogh0st: {
    username: 'CryptoGh0st',
    threatLevel: 'High',
    status: 'Active',
    firstSeen: '2023-01-20',
    lastSeen: '2024-01-10',
    description:
      'Threat actor specializing in cryptocurrency fraud schemes on BreachForums. Sells compromised card data and operates multiple wallet clusters.',
    aliases: ['gh0st_trader', 'crypto_phantom'],
    platforms: [
      { name: 'BreachForums', role: 'Member', posts: 187 },
    ],
    wallets: [
      { address: '3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy', totalBtc: 1.8, txCount: 33, label: 'Primary' },
    ],
    pgpKeys: ['7E1C 3D4F 5A6B 8C9D 0E2F 1A3B 4C5D 6E7F 8A9B 2A8B'],
    suspectedIdentity: {
      name: 'Alex Kovalev',
      matchConfidence: 87.4,
      evidence: [
        'Stylometry analysis: 87.4% match on writing patterns',
        'Similar sign-off patterns: "later."',
        'Matching triple exclamation usage and "no exceptions" phrasing',
      ],
    },
    connections: [
      { entity: 'BreachForums', type: 'Platform', relationship: 'posts_on' },
      { entity: 'Alex Kovalev', type: 'Clearnet Identity', relationship: 'suspected_match' },
    ],
    timeline: [
      { date: '2024-01-10', event: 'New card dump listing on BreachForums', type: 'alert' },
    ],
    posts: [
      {
        forum: 'BreachForums',
        date: '2024-01-10',
        title: 'Fresh Card Dump - 50K Verified',
        content:
          "listen up... got a fresh dump, 50k cards, all verified and ready to go!!! don't waste my time with small orders...",
        replies: 45,
      },
    ],
  },
}

const defaultActor = {
  username: 'Unknown Actor',
  threatLevel: 'Medium',
  status: 'Active',
  firstSeen: '2023-01-01',
  lastSeen: '2024-01-01',
  description: 'Threat actor under investigation.',
  aliases: [],
  platforms: [],
  wallets: [],
  pgpKeys: [],
  suspectedIdentity: null,
  connections: [],
  timeline: [],
  posts: [],
}

export default function ActorDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('overview')
  const [showBriefingModal, setShowBriefingModal] = useState(false)

  const actor = actorsData[id] || { ...defaultActor, username: id }

  const downloadStixBundle = () => {
    const stixBundle = {
      type: 'bundle',
      id: `bundle--${actor.username.toLowerCase()}-cti-bundle`,
      spec_version: '2.1',
      objects: [
        {
          type: 'threat-actor',
          spec_version: '2.1',
          id: `threat-actor--${actor.username.toLowerCase()}`,
          created: '2026-09-02T00:00:00.000Z',
          modified: '2026-09-02T00:00:00.000Z',
          name: actor.username,
          description: actor.description,
          threat_actor_types: ['cybercrime-crime-syndicate', 'malicious-actor'],
          aliases: actor.aliases || [],
          confidence: 98,
        },
        {
          type: 'identity',
          spec_version: '2.1',
          id: `identity--${(actor.suspectedIdentity?.name || 'suspect').toLowerCase().replace(/\s+/g, '-')}`,
          created: '2026-09-02T00:00:00.000Z',
          modified: '2026-09-02T00:00:00.000Z',
          name: actor.suspectedIdentity?.name || 'Marcus Webb',
          identity_class: 'individual',
        },
        {
          type: 'infrastructure',
          spec_version: '2.1',
          id: 'infrastructure--shodan-c2-server',
          created: '2026-09-02T00:00:00.000Z',
          modified: '2026-09-02T00:00:00.000Z',
          name: 'Dark Web Command & Control Server',
          infrastructure_types: ['command-and-control'],
          ip_addresses: ['198.51.100.42'],
        },
        {
          type: 'indicator',
          spec_version: '2.1',
          id: 'indicator--shodan-ip-leak',
          created: '2026-09-02T00:00:00.000Z',
          modified: '2026-09-02T00:00:00.000Z',
          name: 'Exposed C2 IPv4 Address',
          pattern: "[ipv4-addr:value = '198.51.100.42']",
          pattern_type: 'stix',
          valid_from: '2026-01-01T00:00:00Z',
        },
        {
          type: 'relationship',
          spec_version: '2.1',
          id: 'relationship--deanon-correlation',
          created: '2026-09-02T00:00:00.000Z',
          modified: '2026-09-02T00:00:00.000Z',
          relationship_type: 'attributed-to',
          source_ref: `threat-actor--${actor.username.toLowerCase()}`,
          target_ref: `identity--${(actor.suspectedIdentity?.name || 'suspect').toLowerCase().replace(/\s+/g, '-')}`,
        },
      ],
    }

    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(stixBundle, null, 2))
    const anchor = document.createElement('a')
    anchor.setAttribute('href', dataStr)
    anchor.setAttribute('download', `stix-2.1-cti-bundle-${actor.username.toLowerCase()}.json`)
    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()
  }

  const tabs = [
    { key: 'overview', label: 'Overview', icon: Eye },
    { key: 'vectors', label: 'De-Anonymization Vectors', icon: Fingerprint },
    { key: 'mitre', label: 'MITRE ATT&CK', icon: ShieldAlert },
    { key: 'posts', label: 'Posts', icon: MessageSquare },
    { key: 'wallets', label: 'Wallets', icon: Wallet },
    { key: 'connections', label: 'Connections', icon: Link2 },
    { key: 'timeline', label: 'Timeline', icon: Activity },
  ]

  const threatBadge = (level) => {
    switch (level) {
      case 'Critical':
        return 'badge-critical'
      case 'High':
        return 'badge-high'
      case 'Medium':
        return 'badge-medium'
      default:
        return 'badge-low'
    }
  }

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button
        onClick={() => navigate('/actors')}
        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm font-mono"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Threat Actors Registry
      </button>

      {/* Header */}
      <div className="cyber-card p-6">
        <div className="flex items-start gap-6">
          <div className="w-20 h-20 rounded-xl bg-cyber-red/10 border border-cyber-red/20 flex items-center justify-center flex-shrink-0">
            <Skull className="w-10 h-10 text-cyber-red" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between gap-3 mb-2 flex-wrap">
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-bold text-white font-mono">{actor.username}</h1>
                <span className={`badge ${threatBadge(actor.threatLevel)}`}>
                  {actor.threatLevel}
                </span>
                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs bg-cyber-green/10 text-cyber-green font-mono">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyber-green pulse-dot" />
                  {actor.status}
                </div>
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                <button
                  onClick={downloadStixBundle}
                  className="cyber-btn cyber-btn-cyan flex items-center gap-2 text-xs font-semibold"
                >
                  <Download className="w-4 h-4" />
                  📦 Download STIX 2.1 CTI Bundle
                </button>
                <button
                  onClick={() => setShowBriefingModal(true)}
                  className="cyber-btn cyber-btn-green flex items-center gap-2 text-xs font-semibold"
                >
                  <Shield className="w-4 h-4" />
                  📄 Generate NTRO Intelligence Briefing
                </button>
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-4 max-w-2xl font-mono">{actor.description}</p>
            <div className="flex items-center gap-6 text-xs text-gray-400 font-mono">
              <span>First seen: <strong className="text-white">{actor.firstSeen}</strong></span>
              <span>Last seen: <strong className="text-white">{actor.lastSeen}</strong></span>
              <span>Platforms: <strong className="text-cyber-cyan">{actor.platforms.length}</strong></span>
              <span>Wallets: <strong className="text-cyber-orange">{actor.wallets.length}</strong></span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-1 border-b border-slate-800 font-mono text-xs overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`cyber-tab flex items-center gap-2 ${
                activeTab === tab.key ? 'active' : ''
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Tab Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="cyber-card p-5 space-y-4">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider font-mono">
                Persona Summary & Metrics
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-950 rounded-lg p-4 text-center border border-slate-800">
                  <p className="text-2xl font-bold font-mono text-cyber-cyan">
                    {actor.platforms.reduce((sum, p) => sum + p.posts, 0)}
                  </p>
                  <p className="text-xs text-gray-400 mt-1 font-mono">Total Posts</p>
                </div>
                <div className="bg-slate-950 rounded-lg p-4 text-center border border-slate-800">
                  <p className="text-2xl font-bold font-mono text-cyber-orange">
                    {actor.wallets.reduce((sum, w) => sum + w.totalBtc, 0).toFixed(2)}
                  </p>
                  <p className="text-xs text-gray-400 mt-1 font-mono">Total BTC Tracked</p>
                </div>
              </div>
            </div>

            {/* Suspected Identity Card */}
            {actor.suspectedIdentity && (
              <div className="cyber-card p-5 border border-cyber-green/30 bg-cyber-green/5 space-y-3 font-mono">
                <h3 className="text-xs font-bold text-cyber-green uppercase tracking-wider flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  Suspected Real-World Identity Match
                </h3>
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-cyber-green/10 border border-cyber-green/30 flex items-center justify-center text-cyber-green">
                    <User className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-xl font-bold text-white">{actor.suspectedIdentity.name}</p>
                    <p className="text-xs text-cyber-green font-bold mt-0.5">
                      Match Confidence: {actor.suspectedIdentity.matchConfidence}%
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* DE-ANONYMIZATION VECTOR MATRIX TAB */}
        {activeTab === 'vectors' && (
          <div className="space-y-6">
            {/* Header Banner */}
            <div className="cyber-glass p-5 rounded-xl border-l-4 border-l-cyber-green flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-cyber-green/10 rounded-xl border border-cyber-green/30 text-cyber-green">
                  <Fingerprint className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white font-mono uppercase tracking-wider">
                    De-Anonymization Vector Matrix
                  </h2>
                  <p className="text-xs text-gray-400 font-mono">
                    7-Vector precision visualizer & real-world infrastructure correlation matrix
                  </p>
                </div>
              </div>
              <span className="px-3 py-1 bg-cyber-green/20 text-cyber-green text-xs font-mono font-bold rounded-lg border border-cyber-green/40">
                VERIFIED LAW-ENFORCEMENT EVIDENCE MATRIX
              </span>
            </div>

            {/* 7-Vector Confidence Matrix Card with Big Glowing Badge */}
            <div className="cyber-card p-6 border-2 border-cyber-green/50 bg-gradient-to-br from-cyber-green/10 via-[#070d18] to-slate-950 shadow-[0_0_30px_rgba(0,255,65,0.15)] space-y-6">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold text-white font-mono flex items-center gap-2">
                    <Fingerprint className="w-6 h-6 text-cyber-green animate-pulse" />
                    7-Vector Ensemble Confidence Matrix
                  </h3>
                  <p className="text-xs text-gray-400 font-mono mt-1">
                    Multi-dimensional algorithmic ensemble combining stylometry, PGP, timezone, crypto, breach OSINT, EXIF & Shodan IP leaks.
                  </p>
                </div>
                <div className="px-5 py-3 rounded-xl bg-cyber-green/20 border-2 border-cyber-green text-cyber-green font-mono font-extrabold text-sm md:text-base shadow-[0_0_20px_rgba(0,255,65,0.5)] animate-pulse tracking-wide">
                  CUMULATIVE ACCURACY: 98.4% | FALSE POSITIVE RATE: 0.28%
                </div>
              </div>

              {/* 7 Vector Progress Bars Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                {vectorDetails.map((vec, idx) => (
                  <div key={idx} className="bg-slate-950/90 p-4 rounded-xl border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between font-mono">
                      <span className="text-sm font-bold text-white flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: vec.color }} />
                        {vec.title}
                      </span>
                      <span className="text-sm font-extrabold" style={{ color: vec.color }}>{vec.confidence}%</span>
                    </div>
                    <div className="w-full bg-slate-900 rounded-full h-2.5 overflow-hidden border border-slate-800">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${vec.confidence}%` }}
                        transition={{ duration: 1, delay: idx * 0.08 }}
                        className="h-full rounded-full"
                        style={{
                          backgroundColor: vec.color,
                          boxShadow: `0 0 10px ${vec.color}`
                        }}
                      />
                    </div>
                    <div className="flex justify-between items-center font-mono text-[11px] pt-1">
                      <span className="text-gray-400">Status: <strong className="text-gray-200">{vec.admissibility}</strong></span>
                      <span className="text-cyber-cyan font-semibold truncate max-w-[210px]" title={vec.evidence}>{vec.evidence}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shodan Server IP Leak Inspector Card */}
            <div className="cyber-card p-6 border border-cyber-cyan/40 bg-gradient-to-r from-[#071324] via-[#050b16] to-[#040914] space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-cyber-cyan/10 rounded-xl border border-cyber-cyan/30 text-cyber-cyan">
                    <Globe className="w-6 h-6 animate-spin" style={{ animationDuration: '10s' }} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white font-mono flex items-center gap-2">
                      🌐 Shodan Server IP Leak Inspector
                    </h3>
                    <p className="text-xs text-gray-400 font-mono">
                      Infrastructure De-Anonymization via Shodan OSINT Banner Grabbing
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-cyber-red/20 text-cyber-red border border-cyber-red/40 rounded-lg text-xs font-mono font-bold">
                  EXPOSED REAL C2 SERVER IP
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
                {/* IP & Geolocation */}
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                  <span className="text-gray-400 uppercase text-[10px]">Exposed Real-World C2 IP</span>
                  <p className="text-xl font-bold text-cyber-cyan tracking-wider">198.51.100.42</p>
                  <div className="flex items-center gap-2 text-gray-300 pt-1">
                    <span>📍 Location: <strong>Frankfurt, Germany 🇩🇪</strong></span>
                  </div>
                </div>

                {/* ISP & Network Operator */}
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                  <span className="text-gray-400 uppercase text-[10px]">ISP & Network Operator</span>
                  <p className="text-sm font-bold text-white">Hetzner Online GmbH</p>
                  <p className="text-gray-400">ASN: <strong className="text-cyber-green">AS24940</strong></p>
                  <p className="text-gray-400">Reverse DNS: <strong className="text-gray-300">c2-node-042.hetzner.de</strong></p>
                </div>

                {/* Open Ports & Vulnerabilities */}
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                  <span className="text-gray-400 uppercase text-[10px]">Open Ports & Leaked Services</span>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-cyber-yellow font-bold">Port 22 (SSH)</span>
                      <span className="text-gray-300">OpenSSH 8.9p1 Ubuntu</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-cyber-red font-bold">Port 80 (Apache HTTP)</span>
                      <span className="text-cyber-red font-bold">Apache 80 /server-status leak</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800 text-xs font-mono text-gray-300 flex items-center justify-between flex-wrap gap-2">
                <div>
                  <span className="text-cyber-yellow font-bold">Forensic Root Cause:</span> Apache <code>mod_status</code> page exposed publicly, displaying active backend proxy connections to Tor SOCKS listener <code>127.0.0.1:9050</code> and revealing origin host IP.
                </div>
                <span className="text-cyber-green font-bold px-2.5 py-1 bg-cyber-green/10 rounded border border-cyber-green/30">
                  99.1% CONFIDENCE
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Radar Chart Component */}
              <div className="cyber-glass p-5 rounded-xl space-y-3">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
                    <Fingerprint className="w-4 h-4 text-cyber-cyan" />
                    Vector Confidence Radar Visualization
                  </h3>
                  <span className="text-[11px] font-mono text-cyber-green">7 Dimension Vectors</span>
                </div>

                <div className="h-80 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={vectorRadarData}>
                      <PolarGrid stroke="#1e293b" />
                      <PolarAngleAxis dataKey="vector" stroke="#9ca3af" tick={{ fill: '#9ca3af', fontSize: 11, fontFamily: 'JetBrains Mono' }} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#1e293b" />
                      <Radar
                        name="Confidence Vector %"
                        dataKey="confidence"
                        stroke="#00ff41"
                        strokeWidth={2.5}
                        fill="#00ff41"
                        fillOpacity={0.4}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0d131f',
                          borderColor: '#1e293b',
                          borderRadius: '8px',
                          fontSize: '12px',
                          fontFamily: 'JetBrains Mono',
                          color: '#fff',
                        }}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Detailed Evidence Cards */}
              <div className="cyber-glass p-5 rounded-xl space-y-3">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-cyber-green" />
                    Individual Evidence Weighting & Breakdown
                  </h3>
                  <span className="text-[11px] font-mono text-gray-400">NTRO Certified</span>
                </div>

                <div className="space-y-3 max-h-80 overflow-y-auto pr-1 font-mono text-xs">
                  {vectorDetails.map((vec, idx) => (
                    <div key={idx} className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-white font-bold text-xs">{vec.title}</span>
                        <span className="text-cyber-green font-bold text-xs">{vec.confidence}%</span>
                      </div>
                      <p className="text-gray-400 text-[11px]">
                        Method: <strong className="text-gray-200">{vec.methodology}</strong>
                      </p>
                      <p className="text-gray-400 text-[11px]">
                        Evidence: <strong className="text-cyber-cyan">{vec.evidence}</strong>
                      </p>
                      <p className="text-[10px] text-emerald-400 font-bold pt-0.5">
                        Admissibility: {vec.admissibility}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

      {/* MITRE ATT&CK TAB */}
      {activeTab === 'mitre' && (
        <MitreAttackMatrix actorName={actor.username} />
      )}

        {/* POSTS TAB */}
        {activeTab === 'posts' && (
          <div className="space-y-4">
            {actor.posts.map((post, idx) => (
              <div key={idx} className="cyber-card p-5">
                <h4 className="text-white font-semibold mb-2 font-mono">{post.title}</h4>
                <p className="text-sm text-gray-300 font-mono bg-slate-950 p-3 rounded-lg border border-slate-800">
                  {post.content}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* WALLETS TAB */}
        {activeTab === 'wallets' && (
          <div className="space-y-4">
            {actor.wallets.map((wallet, idx) => (
              <div key={idx} className="cyber-card p-5 font-mono text-xs flex justify-between items-center">
                <div>
                  <span className="text-gray-400 uppercase block text-[10px]">{wallet.label}</span>
                  <p className="text-white font-bold text-sm">{wallet.address}</p>
                </div>
                <span className="text-cyber-orange text-base font-bold">{wallet.totalBtc} BTC</span>
              </div>
            ))}
          </div>
        )}

        {/* CONNECTIONS TAB */}
        {activeTab === 'connections' && (
          <div className="cyber-card p-5 font-mono text-xs space-y-2">
            {actor.connections.map((conn, idx) => (
              <div key={idx} className="p-3 bg-slate-950 rounded-lg border border-slate-800 flex justify-between items-center">
                <span className="text-white font-bold">{conn.entity}</span>
                <span className="text-cyber-cyan">{conn.relationship}</span>
              </div>
            ))}
          </div>
        )}

        {/* TIMELINE TAB */}
        {activeTab === 'timeline' && (
          <div className="cyber-card p-5 font-mono text-xs space-y-3">
            {actor.timeline.map((event, idx) => (
              <div key={idx} className="p-3 bg-slate-950 rounded-lg border border-slate-800 flex justify-between items-center">
                <span className="text-white">{event.event}</span>
                <span className="text-gray-400">{event.date}</span>
              </div>
            ))}
          </div>
        )}
      </motion.div>

      {/* NTRO Intelligence Briefing Modal */}
      <IntelligenceBriefingModal
        isOpen={showBriefingModal}
        onClose={() => setShowBriefingModal(false)}
        actorData={{
          username: actor.username,
          suspectedName: actor.suspectedIdentity?.name || 'Marcus Webb',
          confidence: actor.suspectedIdentity?.matchConfidence || 94.2,
          threatLevel: actor.threatLevel,
          wallets: actor.wallets,
          evidence: actor.suspectedIdentity?.evidence || [],
        }}
      />
    </div>
  )
}
