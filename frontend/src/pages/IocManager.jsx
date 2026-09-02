import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ShieldAlert,
  Search,
  Filter,
  Globe,
  Database,
  Key,
  Mail,
  Bitcoin,
  FileCode,
  ExternalLink,
  Download,
  Copy,
  Check,
  AlertTriangle,
  Activity,
  Layers,
  CheckCircle,
  Eye,
} from 'lucide-react'

// Initial Indicators of Compromise dataset
const initialIocs = [
  {
    id: 'IOC-1001',
    value: '198.51.100.42',
    type: 'IP Address',
    riskScore: 98,
    firstSeen: '2024-01-02',
    lastSeen: '2024-01-15',
    threatActor: 'PhantomSilk',
    actorId: 'phantomsilk',
    metadata: {
      asn: 'AS24940 (Hetzner Online GmbH)',
      location: 'Frankfurt, Germany 🇩🇪',
      ports: '22 (SSH), 80 (Apache), 9050 (Tor SOCKS)',
      shodanBanner: 'Apache/2.4.52 (Ubuntu) mod_status leak origin IP',
    },
  },
  {
    id: 'IOC-1002',
    value: 'darkmarket-escrow-node.onion',
    type: 'Domain',
    riskScore: 95,
    firstSeen: '2023-11-10',
    lastSeen: '2024-01-14',
    threatActor: 'PhantomSilk',
    actorId: 'phantomsilk',
    metadata: {
      registrar: 'Tor Onion V3 Naming Service',
      dnsRecords: 'v3 onion address resolved to Tor entry node circuit',
      category: 'Dark Web Vendor Escrow & C2 Infrastructure',
    },
  },
  {
    id: 'IOC-1003',
    value: 'stolen-creds-api.ru',
    type: 'Domain',
    riskScore: 88,
    firstSeen: '2023-08-01',
    lastSeen: '2024-01-10',
    threatActor: 'CryptoGh0st',
    actorId: 'cryptogh0st',
    metadata: {
      registrar: 'Reg.ru LLC',
      location: 'Moscow, Russia 🇷🇺',
      category: 'Credit Card Dump Dropzone API',
    },
  },
  {
    id: 'IOC-1004',
    value: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    type: 'File Hash (SHA256)',
    riskScore: 92,
    firstSeen: '2023-12-05',
    lastSeen: '2024-01-12',
    threatActor: 'PhantomSilk',
    actorId: 'phantomsilk',
    metadata: {
      fileName: 'phantom_stealer_v2.exe',
      fileType: 'PE32+ Executable (x86-64 GUI) Windows',
      vtScore: '68/72 Detections (Trojan.Generic.Stealer)',
    },
  },
  {
    id: 'IOC-1005',
    value: '8f3c7a912e4b5d6f1a8c9b0e2f4a5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b',
    type: 'File Hash (SHA256)',
    riskScore: 76,
    firstSeen: '2024-01-01',
    lastSeen: '2024-01-08',
    threatActor: 'CryptoGh0st',
    actorId: 'cryptogh0st',
    metadata: {
      fileName: 'card_clipper_payload.dll',
      fileType: 'Dynamic Link Library (DLL)',
      vtScore: '45/70 Detections (Clipper.BrowserHook)',
    },
  },
  {
    id: 'IOC-1006',
    value: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
    type: 'Crypto Wallet',
    riskScore: 96,
    firstSeen: '2022-03-14',
    lastSeen: '2024-01-15',
    threatActor: 'PhantomSilk',
    actorId: 'phantomsilk',
    metadata: {
      blockchain: 'Bitcoin Mainnet (BTC)',
      totalVolume: '2.5000 BTC ($162,500 USD)',
      txCount: 47,
      depositKYC: 'Binance KYC Account #BN-88392-UK',
    },
  },
  {
    id: 'IOC-1007',
    value: '3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy',
    type: 'Crypto Wallet',
    riskScore: 85,
    firstSeen: '2023-01-20',
    lastSeen: '2024-01-10',
    threatActor: 'CryptoGh0st',
    actorId: 'cryptogh0st',
    metadata: {
      blockchain: 'Bitcoin Mainnet (BTC)',
      totalVolume: '1.8000 BTC ($117,000 USD)',
      txCount: 33,
      depositKYC: 'Kraken Verified Account #KR-99120',
    },
  },
  {
    id: 'IOC-1008',
    value: 'CVE-2023-38831',
    type: 'CVE ID',
    riskScore: 99,
    firstSeen: '2023-09-12',
    lastSeen: '2024-01-14',
    threatActor: 'PhantomSilk',
    actorId: 'phantomsilk',
    metadata: {
      cveTitle: 'WinRAR Remote Code Execution Vulnerability',
      cvssScore: '7.8 HIGH (CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H)',
      exploitAvailability: 'Public PoC weaponized in dark web marketplace downloads',
    },
  },
  {
    id: 'IOC-1009',
    value: 'CVE-2024-21412',
    type: 'CVE ID',
    riskScore: 90,
    firstSeen: '2024-01-02',
    lastSeen: '2024-01-11',
    threatActor: 'CryptoGh0st',
    actorId: 'cryptogh0st',
    metadata: {
      cveTitle: 'Microsoft SmartScreen Security Feature Bypass',
      cvssScore: '8.1 HIGH',
      exploitAvailability: 'Active in credit card phishing links',
    },
  },
  {
    id: 'IOC-1010',
    value: 'm.webb@protonmail.com',
    type: 'Email',
    riskScore: 94,
    firstSeen: '2021-06-18',
    lastSeen: '2024-01-15',
    threatActor: 'PhantomSilk (Marcus Webb)',
    actorId: 'phantomsilk',
    metadata: {
      breaches: 'LinkedIn 2021 Leak, HaveIBeenPwned Database',
      linkedIdentity: 'Marcus Webb (Clearnet Software Engineer)',
      pgpSubkey: '4A2B 7C8D 1E3F 5A6B 9C0D 2E4F 6A7B 8C9D 0E1F 9F3D',
    },
  },
  {
    id: 'IOC-1011',
    value: 'gh0st_admin@tuta.io',
    type: 'Email',
    riskScore: 82,
    firstSeen: '2023-02-15',
    lastSeen: '2024-01-09',
    threatActor: 'CryptoGh0st (Alex Kovalev)',
    actorId: 'cryptogh0st',
    metadata: {
      breaches: 'BreachForums DB Leak',
      linkedIdentity: 'Alex Kovalev (Suspected Freelance Botmaster)',
    },
  },
]

export default function IocManager() {
  const [iocs] = useState(initialIocs)
  const [selectedTypeFilter, setSelectedTypeFilter] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeInvestigateIoc, setActiveInvestigateIoc] = useState(null)
  const [copiedId, setCopiedId] = useState(null)

  const iocTypes = [
    'All',
    'IP Address',
    'Domain',
    'File Hash (SHA256)',
    'Crypto Wallet',
    'CVE ID',
    'Email',
  ]

  const getTypeIcon = (type) => {
    switch (type) {
      case 'IP Address':
        return <Globe className="w-4 h-4 text-cyber-cyan" />
      case 'Domain':
        return <Database className="w-4 h-4 text-purple-400" />
      case 'File Hash (SHA256)':
        return <FileCode className="w-4 h-4 text-cyber-yellow" />
      case 'Crypto Wallet':
        return <Bitcoin className="w-4 h-4 text-cyber-orange" />
      case 'CVE ID':
        return <ShieldAlert className="w-4 h-4 text-cyber-red" />
      case 'Email':
        return <Mail className="w-4 h-4 text-emerald-400" />
      default:
        return <Key className="w-4 h-4 text-gray-400" />
    }
  }

  const getRiskBadge = (score) => {
    if (score >= 90) {
      return {
        label: 'CRITICAL',
        bg: 'bg-cyber-red/20 text-cyber-red border-cyber-red/40 shadow-[0_0_8px_rgba(255,0,64,0.3)]',
      }
    } else if (score >= 80) {
      return {
        label: 'HIGH',
        bg: 'bg-cyber-orange/20 text-cyber-orange border-cyber-orange/40 shadow-[0_0_8px_rgba(255,183,0,0.3)]',
      }
    } else {
      return {
        label: 'MEDIUM',
        bg: 'bg-cyber-yellow/20 text-cyber-yellow border-cyber-yellow/40',
      }
    }
  }

  // Filtered dataset
  const filteredIocs = iocs.filter((ioc) => {
    const matchesType = selectedTypeFilter === 'All' || ioc.type === selectedTypeFilter
    const matchesSearch =
      ioc.value.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ioc.threatActor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ioc.id.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesType && matchesSearch
  })

  // Summary Metrics
  const totalCount = iocs.length
  const criticalCount = iocs.filter((i) => i.riskScore >= 90).length
  const highCount = iocs.filter((i) => i.riskScore >= 80 && i.riskScore < 90).length
  const actorCount = new Set(iocs.map((i) => i.threatActor)).size

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const downloadSingleStix = (ioc) => {
    const stixIndicator = {
      type: 'indicator',
      spec_version: '2.1',
      id: `indicator--${ioc.id.toLowerCase()}`,
      created: '2026-09-02T00:00:00.000Z',
      modified: '2026-09-02T00:00:00.000Z',
      name: `${ioc.type}: ${ioc.value}`,
      description: `Indicator associated with threat actor ${ioc.threatActor}`,
      indicator_types: ['malicious-activity'],
      pattern: `[${ioc.type.toLowerCase().replace(/\s+/g, '-')}:value = '${ioc.value}']`,
      pattern_type: 'stix',
      valid_from: `${ioc.firstSeen}T00:00:00Z`,
      confidence: ioc.riskScore,
    }

    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(stixIndicator, null, 2))
    const anchor = document.createElement('a')
    anchor.setAttribute('href', dataStr)
    anchor.setAttribute('download', `stix-ioc-${ioc.id}.json`)
    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()
  }

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="cyber-glass p-6 rounded-xl border-l-4 border-l-cyber-red flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-cyber-red/10 rounded-xl border border-cyber-red/30 text-cyber-red">
            <ShieldAlert className="w-8 h-8 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-white font-mono uppercase tracking-wider">
                IOC Management Explorer
              </h1>
              <span className="px-2.5 py-0.5 rounded bg-cyber-red/20 text-cyber-red border border-cyber-red/40 text-xs font-mono font-bold">
                SOC THREAT CTI
              </span>
            </div>
            <p className="text-xs text-gray-400 font-mono mt-1">
              Centralized Cyber Threat Intelligence database for Indicators of Compromise across dark web vendors and infrastructure
            </p>
          </div>
        </div>
      </div>

      {/* Top Telemetry Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono">
        <div className="cyber-card p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-gray-400 uppercase tracking-wider block">Total Tracked IOCs</span>
            <span className="text-2xl font-bold text-white mt-1 block">{totalCount}</span>
          </div>
          <div className="p-3 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan">
            <Layers className="w-5 h-5" />
          </div>
        </div>

        <div className="cyber-card p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-gray-400 uppercase tracking-wider block">Critical Risk (90+)</span>
            <span className="text-2xl font-bold text-cyber-red mt-1 block">{criticalCount}</span>
          </div>
          <div className="p-3 rounded-lg bg-cyber-red/10 border border-cyber-red/30 text-cyber-red">
            <AlertTriangle className="w-5 h-5 animate-bounce" />
          </div>
        </div>

        <div className="cyber-card p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-gray-400 uppercase tracking-wider block">High Risk (80-89)</span>
            <span className="text-2xl font-bold text-cyber-orange mt-1 block">{highCount}</span>
          </div>
          <div className="p-3 rounded-lg bg-cyber-orange/10 border border-cyber-orange/30 text-cyber-orange">
            <Activity className="w-5 h-5" />
          </div>
        </div>

        <div className="cyber-card p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-gray-400 uppercase tracking-wider block">Threat Actor Links</span>
            <span className="text-2xl font-bold text-cyber-green mt-1 block">{actorCount} Entities</span>
          </div>
          <div className="p-3 rounded-lg bg-cyber-green/10 border border-cyber-green/30 text-cyber-green">
            <CheckCircle className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Control Bar: Filter Pills & Search */}
      <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-4 font-mono text-xs">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full lg:w-auto pb-1 lg:pb-0">
            <span className="text-gray-400 flex items-center gap-1.5 mr-2 text-xs flex-shrink-0">
              <Filter className="w-3.5 h-3.5 text-cyber-cyan" /> IOC Type Filter:
            </span>
            {iocTypes.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedTypeFilter(type)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex-shrink-0 ${
                  selectedTypeFilter === type
                    ? 'bg-cyber-cyan/20 text-cyber-cyan border border-cyber-cyan/50 shadow-[0_0_10px_rgba(0,212,255,0.2)]'
                    : 'bg-slate-900 text-gray-400 hover:text-gray-200 border border-slate-800'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full lg:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by IOC value, actor, or ID..."
              className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyber-cyan font-mono"
            />
          </div>
        </div>
      </div>

      {/* IOC Data Table */}
      <div className="cyber-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="cyber-table">
            <thead>
              <tr className="bg-slate-950">
                <th>Indicator ID & Value</th>
                <th>IOC Type</th>
                <th>Risk Score</th>
                <th>First Seen</th>
                <th>Last Seen</th>
                <th>Threat Actor Association</th>
                <th className="text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredIocs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-gray-500 font-mono italic">
                    No Indicators of Compromise found matching your filter criteria.
                  </td>
                </tr>
              ) : (
                filteredIocs.map((ioc) => {
                  const riskInfo = getRiskBadge(ioc.riskScore)
                  return (
                    <tr key={ioc.id} className="hover:bg-slate-900/60 transition-colors">
                      {/* Indicator ID & Value */}
                      <td className="py-3.5">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-gray-500 font-bold px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800">
                            {ioc.id}
                          </span>
                          <span className="text-sm font-bold text-white font-mono break-all max-w-xs truncate" title={ioc.value}>
                            {ioc.value}
                          </span>
                          <button
                            onClick={() => handleCopy(ioc.value, ioc.id)}
                            className="text-gray-500 hover:text-cyber-cyan transition-colors"
                            title="Copy IOC Value"
                          >
                            {copiedId === ioc.id ? (
                              <Check className="w-3.5 h-3.5 text-cyber-green" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </td>

                      {/* IOC Type */}
                      <td>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-gray-300">
                          {getTypeIcon(ioc.type)}
                          {ioc.type}
                        </span>
                      </td>

                      {/* Risk Score */}
                      <td>
                        <div className="flex items-center gap-2 font-mono">
                          <span className={`px-2 py-0.5 rounded text-[11px] font-bold border ${riskInfo.bg}`}>
                            {ioc.riskScore}/100 ({riskInfo.label})
                          </span>
                        </div>
                      </td>

                      {/* First Seen */}
                      <td className="text-gray-400 text-xs font-mono">{ioc.firstSeen}</td>

                      {/* Last Seen */}
                      <td className="text-gray-400 text-xs font-mono">{ioc.lastSeen}</td>

                      {/* Threat Actor Association */}
                      <td>
                        <span className="px-2.5 py-1 rounded-lg bg-cyber-green/10 text-cyber-green border border-cyber-green/30 text-xs font-bold font-mono inline-block">
                          {ioc.threatActor}
                        </span>
                      </td>

                      {/* Action */}
                      <td className="text-right">
                        <button
                          onClick={() => setActiveInvestigateIoc(ioc)}
                          className="cyber-btn cyber-btn-cyan text-xs font-bold py-1 px-3 flex items-center gap-1.5 ml-auto"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Investigate</span>
                        </button>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Investigation Deep-Dive Modal */}
      <AnimatePresence>
        {activeInvestigateIoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setActiveInvestigateIoc(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0a0f1b] border-2 border-cyber-cyan/60 rounded-xl p-6 max-w-2xl w-full shadow-[0_0_50px_rgba(0,212,255,0.25)] font-mono space-y-5"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between border-b border-slate-800 pb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-xs font-bold text-gray-400">
                      {activeInvestigateIoc.id}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded text-xs font-bold border ${getRiskBadge(activeInvestigateIoc.riskScore).bg}`}>
                      Risk Score: {activeInvestigateIoc.riskScore}/100
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white break-all flex items-center gap-2">
                    {getTypeIcon(activeInvestigateIoc.type)}
                    {activeInvestigateIoc.value}
                  </h3>
                  <p className="text-xs text-cyber-cyan mt-0.5">
                    Associated Threat Actor: <strong className="text-cyber-green">{activeInvestigateIoc.threatActor}</strong>
                  </p>
                </div>
                <button
                  onClick={() => setActiveInvestigateIoc(null)}
                  className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-gray-400 hover:text-white border border-slate-800 text-xs transition-colors cursor-pointer"
                >
                  ✕ Close
                </button>
              </div>

              {/* Forensic Metadata Grid */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
                <h4 className="text-xs font-bold text-cyber-cyan uppercase tracking-wider">
                  🔍 SOC Forensic Intelligence Breakdown
                </h4>
                <div className="space-y-2 text-xs">
                  {Object.entries(activeInvestigateIoc.metadata).map(([key, val]) => (
                    <div key={key} className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-900 pb-1.5 gap-1">
                      <span className="text-gray-400 capitalize">{key.replace(/([A-Z])/g, ' $1')}:</span>
                      <span className="text-white font-bold break-all">{val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Timeline details */}
              <div className="grid grid-cols-2 gap-4 font-mono text-xs">
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                  <span className="text-gray-400 text-[10px] block">FIRST OBSERVED</span>
                  <span className="text-white font-bold">{activeInvestigateIoc.firstSeen}</span>
                </div>
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                  <span className="text-gray-400 text-[10px] block">LAST OBSERVED</span>
                  <span className="text-white font-bold">{activeInvestigateIoc.lastSeen}</span>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-800 gap-3 flex-wrap">
                <button
                  onClick={() => downloadSingleStix(activeInvestigateIoc)}
                  className="cyber-btn cyber-btn-cyan text-xs font-bold flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" /> Export STIX 2.1 Object
                </button>

                <button
                  onClick={() => setActiveInvestigateIoc(null)}
                  className="cyber-btn cyber-btn-green text-xs font-bold"
                >
                  Complete Investigation
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
