import React, { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Users,
  Skull,
  Wallet,
  Globe,
  Clock,
  ArrowRight,
  Search,
  Filter,
  Shield,
  LayoutGrid,
  List,
  CheckCircle,
  AlertTriangle,
  Eye,
} from 'lucide-react'

const actors = [
  {
    id: 'phantomsilk',
    username: 'PhantomSilk',
    threatLevel: 'Critical',
    description: 'High-volume dark web vendor. Active on DarkMarket and Dread.',
    forums: ['DarkMarket', 'Dread'],
    walletsCount: 5,
    lastSeen: '2024-01-15',
    firstSeen: '2022-03-14',
    postsCount: 342,
    status: 'Active',
    suspectedIdentity: 'Marcus Webb',
    matchConfidence: 94.2,
  },
  {
    id: 'cryptogh0st',
    username: 'CryptoGh0st',
    threatLevel: 'High',
    description: 'Cryptocurrency fraud specialist. Active on BreachForums.',
    forums: ['BreachForums'],
    walletsCount: 3,
    lastSeen: '2024-01-10',
    firstSeen: '2023-01-20',
    postsCount: 187,
    status: 'Active',
    suspectedIdentity: 'Alex Kovalev',
    matchConfidence: 87.4,
  },
  {
    id: 'silkworm_admin',
    username: 'SilkWorm_Admin',
    threatLevel: 'Critical',
    description: 'DarkMarket Forum administrator. Controls vendor approval process.',
    forums: ['DarkMarket'],
    walletsCount: 8,
    lastSeen: '2024-01-12',
    firstSeen: '2021-06-01',
    postsCount: 1205,
    status: 'Active',
    suspectedIdentity: null,
    matchConfidence: 0,
  },
  {
    id: 'n1ghtcrawler',
    username: 'N1ghtCrawler',
    threatLevel: 'High',
    description: 'Exploit broker dealing in zero-day vulnerabilities.',
    forums: ['BreachForums', 'Dread'],
    walletsCount: 2,
    lastSeen: '2024-01-08',
    firstSeen: '2023-05-10',
    postsCount: 95,
    status: 'Active',
    suspectedIdentity: null,
    matchConfidence: 0,
  },
  {
    id: 'darkvendor99',
    username: 'DarkVendor99',
    threatLevel: 'Medium',
    description: 'Mid-tier vendor, primarily selling compromised credentials.',
    forums: ['DarkMarket'],
    walletsCount: 2,
    lastSeen: '2023-12-28',
    firstSeen: '2023-08-15',
    postsCount: 56,
    status: 'Inactive',
    suspectedIdentity: null,
    matchConfidence: 0,
  },
  {
    id: 'z3r0day',
    username: 'Z3r0Day',
    threatLevel: 'High',
    description: 'Ransomware developer and distributor. Sells ransomware-as-a-service.',
    forums: ['BreachForums', 'Dread'],
    walletsCount: 4,
    lastSeen: '2024-01-14',
    firstSeen: '2022-11-03',
    postsCount: 267,
    status: 'Active',
    suspectedIdentity: null,
    matchConfidence: 0,
  },
  {
    id: 'shadowbroker_x',
    username: 'ShadowBroker_X',
    threatLevel: 'Medium',
    description: 'Data broker specializing in leaked databases and PII.',
    forums: ['BreachForums'],
    walletsCount: 1,
    lastSeen: '2024-01-05',
    firstSeen: '2023-09-22',
    postsCount: 34,
    status: 'Active',
    suspectedIdentity: null,
    matchConfidence: 0,
  },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
}

const item = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0 },
}

export default function ThreatActors() {
  const navigate = useNavigate()
  const [filterTab, setFilterTab] = useState('all') // 'all', 'deanon', 'unidentified', 'high_risk'
  const [searchTerm, setSearchTerm] = useState('')
  const [viewMode, setViewMode] = useState('grid') // 'grid', 'table'

  const filteredActors = useMemo(() => {
    return actors.filter((actor) => {
      // Tab Filter
      if (filterTab === 'deanon' && !actor.suspectedIdentity) return false
      if (filterTab === 'unidentified' && actor.suspectedIdentity) return false
      if (filterTab === 'high_risk' && actor.threatLevel !== 'Critical' && actor.threatLevel !== 'High') return false

      // Search Term
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase()
        const matchUser = actor.username.toLowerCase().includes(query)
        const matchId = actor.suspectedIdentity?.toLowerCase().includes(query)
        const matchDesc = actor.description.toLowerCase().includes(query)
        const matchForum = actor.forums.some((f) => f.toLowerCase().includes(query))
        return matchUser || matchId || matchDesc || matchForum
      }

      return true
    })
  }, [filterTab, searchTerm])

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
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Users className="w-7 h-7 text-cyber-red" />
            Threat Actors & Anonymity Intelligence Registry
          </h1>
          <p className="text-gray-400 text-sm mt-1 font-mono">
            Tracked dark web personas, de-anonymized identity matches & vector risk profiles
          </p>
        </div>

        {/* View Toggle & Search */}
        <div className="flex items-center gap-3 flex-wrap sm:flex-nowrap">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search persona, name, forum..."
              className="cyber-input pl-10 font-mono text-xs w-full"
            />
          </div>

          {/* Grid / Table View Toggle */}
          <div className="cyber-glass p-1 rounded-xl flex items-center gap-1 border border-slate-800">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'grid' ? 'bg-cyber-cyan/20 text-cyber-cyan border border-cyber-cyan/40' : 'text-gray-400 hover:text-white'
              }`}
              title="Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'table' ? 'bg-cyber-cyan/20 text-cyber-cyan border border-cyber-cyan/40' : 'text-gray-400 hover:text-white'
              }`}
              title="Table View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Filter Tabs (NEW REQUIREMENT) */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3 font-mono text-xs overflow-x-auto">
        <button
          onClick={() => setFilterTab('all')}
          className={`px-4 py-2 rounded-xl transition-all font-bold flex items-center gap-2 ${
            filterTab === 'all'
              ? 'bg-cyber-cyan/20 text-cyber-cyan border border-cyber-cyan/40 shadow-[0_0_12px_rgba(0,212,255,0.25)]'
              : 'bg-slate-900/60 text-gray-400 hover:text-white border border-slate-800'
          }`}
        >
          All Threat Actors ({actors.length})
        </button>

        <button
          onClick={() => setFilterTab('deanon')}
          className={`px-4 py-2 rounded-xl transition-all font-bold flex items-center gap-2 ${
            filterTab === 'deanon'
              ? 'bg-cyber-green/20 text-cyber-green border border-cyber-green/40 shadow-[0_0_12px_rgba(0,255,65,0.25)]'
              : 'bg-slate-900/60 text-gray-400 hover:text-white border border-slate-800'
          }`}
        >
          <CheckCircle className="w-3.5 h-3.5 text-cyber-green" />
          De-Anonymized ({actors.filter((a) => a.suspectedIdentity).length})
        </button>

        <button
          onClick={() => setFilterTab('unidentified')}
          className={`px-4 py-2 rounded-xl transition-all font-bold flex items-center gap-2 ${
            filterTab === 'unidentified'
              ? 'bg-cyber-yellow/20 text-cyber-yellow border border-cyber-yellow/40 shadow-[0_0_12px_rgba(251,191,36,0.25)]'
              : 'bg-slate-900/60 text-gray-400 hover:text-white border border-slate-800'
          }`}
        >
          Unidentified Persona ({actors.filter((a) => !a.suspectedIdentity).length})
        </button>

        <button
          onClick={() => setFilterTab('high_risk')}
          className={`px-4 py-2 rounded-xl transition-all font-bold flex items-center gap-2 ${
            filterTab === 'high_risk'
              ? 'bg-cyber-red/20 text-cyber-red border border-cyber-red/40 shadow-[0_0_12px_rgba(255,0,64,0.25)]'
              : 'bg-slate-900/60 text-gray-400 hover:text-white border border-slate-800'
          }`}
        >
          <AlertTriangle className="w-3.5 h-3.5 text-cyber-red" />
          High Risk ({actors.filter((a) => a.threatLevel === 'Critical' || a.threatLevel === 'High').length})
        </button>
      </div>

      {/* Summary Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="cyber-card p-4 text-center">
          <p className="text-2xl font-bold font-mono text-white">{filteredActors.length}</p>
          <p className="text-xs text-gray-400 mt-1 font-mono">Matched Registry</p>
        </div>
        <div className="cyber-card p-4 text-center">
          <p className="text-2xl font-bold font-mono text-cyber-red">
            {filteredActors.filter((a) => a.threatLevel === 'Critical').length}
          </p>
          <p className="text-xs text-gray-400 mt-1 font-mono">Critical Threats</p>
        </div>
        <div className="cyber-card p-4 text-center">
          <p className="text-2xl font-bold font-mono text-cyber-green">
            {filteredActors.filter((a) => a.suspectedIdentity).length}
          </p>
          <p className="text-xs text-gray-400 mt-1 font-mono">Real Identity Verified</p>
        </div>
        <div className="cyber-card p-4 text-center">
          <p className="text-2xl font-bold font-mono text-cyber-cyan">
            {filteredActors.filter((a) => a.status === 'Active').length}
          </p>
          <p className="text-xs text-gray-400 mt-1 font-mono">Active Monitoring</p>
        </div>
      </div>

      {/* GRID VIEW */}
      {viewMode === 'grid' && (
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {filteredActors.map((actor) => (
            <motion.div
              key={actor.id}
              variants={item}
              onClick={() => navigate(`/actors/${actor.id}`)}
              className="cyber-card p-5 cursor-pointer group hover:border-cyber-green/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Card Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-cyber-red/10 border border-cyber-red/30 flex items-center justify-center">
                      <Skull className="w-6 h-6 text-cyber-red" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold group-hover:text-cyber-green transition-colors font-mono text-base">
                        {actor.username}
                      </h3>
                      <span className={`badge ${threatBadge(actor.threatLevel)}`}>
                        {actor.threatLevel}
                      </span>
                    </div>
                  </div>
                  <div
                    className={`w-2.5 h-2.5 rounded-full ${
                      actor.status === 'Active' ? 'bg-cyber-green pulse-dot' : 'bg-gray-600'
                    }`}
                  />
                </div>

                <p className="text-xs text-gray-300 mb-4 line-clamp-2 font-mono leading-relaxed">{actor.description}</p>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  <div className="text-center bg-slate-950 p-2 rounded-lg border border-slate-800">
                    <Globe className="w-3.5 h-3.5 text-cyber-cyan mx-auto mb-1" />
                    <p className="text-xs font-mono text-white font-bold">{actor.forums.length}</p>
                    <p className="text-[9px] text-gray-400 uppercase font-mono">Forums</p>
                  </div>
                  <div className="text-center bg-slate-950 p-2 rounded-lg border border-slate-800">
                    <Wallet className="w-3.5 h-3.5 text-cyber-orange mx-auto mb-1" />
                    <p className="text-xs font-mono text-white font-bold">{actor.walletsCount}</p>
                    <p className="text-[9px] text-gray-400 uppercase font-mono">Wallets</p>
                  </div>
                  <div className="text-center bg-slate-950 p-2 rounded-lg border border-slate-800">
                    <Shield className="w-3.5 h-3.5 text-cyber-purple mx-auto mb-1" />
                    <p className="text-xs font-mono text-white font-bold">{actor.postsCount}</p>
                    <p className="text-[9px] text-gray-400 uppercase font-mono">Posts</p>
                  </div>
                </div>

                {/* Identity Match Banner */}
                {actor.suspectedIdentity ? (
                  <div className="bg-cyber-green/10 border border-cyber-green/30 rounded-xl p-2.5 mb-3 font-mono">
                    <p className="text-[9px] text-cyber-green uppercase tracking-wider font-bold">
                      Suspected Clearnet Identity
                    </p>
                    <div className="flex items-center justify-between mt-0.5">
                      <span className="text-xs text-white font-bold">{actor.suspectedIdentity}</span>
                      <span className="text-xs text-cyber-green font-bold bg-cyber-green/20 px-1.5 py-0.2 rounded">
                        {actor.matchConfidence}%
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-2.5 mb-3 font-mono text-center">
                    <p className="text-[10px] text-gray-500 uppercase">Identity Unresolved</p>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-xs text-gray-400 font-mono">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-gray-500" />
                  Last seen: {actor.lastSeen}
                </span>
                <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-cyber-green transition-colors" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* TABLE VIEW (NEW REQUIREMENT) */}
      {viewMode === 'table' && (
        <div className="cyber-glass p-4 rounded-xl border border-slate-800">
          <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead>
                <tr className="bg-slate-900 text-gray-400 border-b border-slate-800">
                  <th className="p-3.5">Persona / Handle</th>
                  <th className="p-3.5">Threat Level</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5">Suspected Clearnet Identity</th>
                  <th className="p-3.5">Confidence</th>
                  <th className="p-3.5">Forums</th>
                  <th className="p-3.5">Wallets</th>
                  <th className="p-3.5">Last Active</th>
                  <th className="p-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 bg-slate-950/80">
                {filteredActors.map((actor) => (
                  <tr
                    key={actor.id}
                    onClick={() => navigate(`/actors/${actor.id}`)}
                    className="hover:bg-slate-900/60 cursor-pointer transition-colors"
                  >
                    <td className="p-3.5 text-white font-bold flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded bg-cyber-red/10 border border-cyber-red/30 flex items-center justify-center text-cyber-red">
                        <Skull className="w-4 h-4" />
                      </div>
                      <span>{actor.username}</span>
                    </td>
                    <td className="p-3.5">
                      <span className={`badge ${threatBadge(actor.threatLevel)}`}>{actor.threatLevel}</span>
                    </td>
                    <td className="p-3.5">
                      <span className={`px-2 py-0.5 rounded text-[10px] ${actor.status === 'Active' ? 'bg-cyber-green/10 text-cyber-green' : 'bg-gray-800 text-gray-400'}`}>
                        {actor.status}
                      </span>
                    </td>
                    <td className="p-3.5 font-bold text-white">
                      {actor.suspectedIdentity ? (
                        <span className="text-cyber-green flex items-center gap-1">
                          <CheckCircle className="w-3.5 h-3.5" />
                          {actor.suspectedIdentity}
                        </span>
                      ) : (
                        <span className="text-gray-500">Unidentified</span>
                      )}
                    </td>
                    <td className="p-3.5 font-bold">
                      {actor.matchConfidence > 0 ? (
                        <span className="text-cyber-green">{actor.matchConfidence}%</span>
                      ) : (
                        <span className="text-gray-600">—</span>
                      )}
                    </td>
                    <td className="p-3.5 text-gray-300">{actor.forums.join(', ')}</td>
                    <td className="p-3.5 text-cyber-orange">{actor.walletsCount} wallets</td>
                    <td className="p-3.5 text-gray-400">{actor.lastSeen}</td>
                    <td className="p-3.5 text-right">
                      <button className="cyber-btn cyber-btn-cyan px-3 py-1 text-[11px] font-bold flex items-center gap-1 ml-auto">
                        <Eye className="w-3.5 h-3.5" /> Inspect
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
