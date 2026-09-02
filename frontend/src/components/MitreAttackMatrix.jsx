import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Shield,
  ShieldAlert,
  ShieldCheck,
  AlertCircle,
  Search,
  Filter,
  CheckCircle,
  ExternalLink,
  ChevronRight,
  Info,
  Terminal,
  Activity,
} from 'lucide-react'

// MITRE ATT&CK Framework Mapping Data
const defaultMitreData = [
  {
    tacticId: 'TA0001',
    tacticName: 'Initial Access',
    techniques: [
      {
        id: 'T1566',
        name: 'Phishing',
        subtechnique: 'T1566.002 - Spearphishing Link',
        status: 'Active',
        confidence: '96%',
        description: 'Actor uses encrypted forum DMs and spoofed escrow links to deliver malicious payloads.',
        evidence: 'Detected in Dread forum DM thread #892 with malicious link obfuscation.',
        mitigation: 'Implement SPF/DKIM/DMARC filtering and dark web link sandbox scanning.',
        detection: 'Sigma Rule: Suspicious external URL parameters in dark web traffic logs.',
      },
      {
        id: 'T1190',
        name: 'Exploit Public-Facing App',
        subtechnique: 'T1190 - Web App Zero-Day',
        status: 'Observed',
        confidence: '84%',
        description: 'Targeted scanning of vulnerable Web3 RPC endpoints and Apache servers.',
        evidence: 'Shodan log correlation shows automated scan signatures against target IP.',
        mitigation: 'Apply patch CVE-2023-38831 and restrict exposed administrative interfaces.',
        detection: 'WAF alert: Anomalous HTTP POST payload size on endpoint /api/v1/auth.',
      },
    ],
  },
  {
    tacticId: 'TA0006',
    tacticName: 'Credential Access',
    techniques: [
      {
        id: 'T1003',
        name: 'OS Credential Dumping',
        subtechnique: 'T1003.001 - LSASS Memory',
        status: 'Active',
        confidence: '98%',
        description: 'Dumping credentials from LSASS process memory using custom Mimikatz loader.',
        evidence: 'Memory dump signature match found in sample phantom_stealer.exe.',
        mitigation: 'Enable Credential Guard & Restrict LSASS memory access rights.',
        detection: 'EDR Event ID 10: Process Access to lsass.exe by unverified binary.',
      },
      {
        id: 'T1110',
        name: 'Brute Force',
        subtechnique: 'T1110.001 - Password Guessing',
        status: 'Observed',
        confidence: '78%',
        description: 'Automated dictionary attacks against SSH and admin portal endpoints.',
        evidence: 'Hydra brute-force pattern matched across exposed C2 server ports.',
        mitigation: 'Enforce MFA and automatic IP banning after 5 failed authentication attempts.',
        detection: 'Failed login count > 50 within 60s from single IP subnet.',
      },
      {
        id: 'T1555',
        name: 'Credentials from Web Browsers',
        subtechnique: 'T1555.003 - Web Data SQLite',
        status: 'Mitigated',
        confidence: '92%',
        description: 'Harvesting stored passwords, cookies, and crypto wallet extension keys.',
        evidence: 'Extracted SQLite queries parsing Chrome Login Data file.',
        mitigation: 'Enforce hardware token authentication (YubiKey) for all operational accounts.',
        detection: 'File access alert: Non-browser process querying %LocalAppData%\\Google\\Chrome.',
      },
    ],
  },
  {
    tacticId: 'TA0011',
    tacticName: 'Command & Control',
    techniques: [
      {
        id: 'T1071',
        name: 'Web Protocols',
        subtechnique: 'T1071.001 - Web Traffic',
        status: 'Active',
        confidence: '99%',
        description: 'C2 beaconing over HTTPS and WebSocket connections disguised as CDN traffic.',
        evidence: 'Exposed origin IP 198.51.100.42 identified in Apache server-status leak.',
        mitigation: 'Deploy TLS inspection and deep packet inspection (DPI) proxy filters.',
        detection: 'Regular beaconing heartbeat every 300 seconds to non-reputable ASN.',
      },
      {
        id: 'T1090',
        name: 'Proxy / Tor Relay',
        subtechnique: 'T1090.003 - Multi-hop Proxy',
        status: 'Active',
        confidence: '95%',
        description: 'Routing all operational traffic through Tor hidden services (127.0.0.1:9050).',
        evidence: 'Shodan leak confirmed local loopback SOCKS5 proxying to Tor entry node.',
        mitigation: 'Block known Tor exit nodes and enforce strict egress network boundaries.',
        detection: 'Tor circuit handshake packets identified in outbound flow logs.',
      },
      {
        id: 'T1573',
        name: 'Encrypted Channel',
        subtechnique: 'T1573.002 - Asymmetric Cryptography',
        status: 'Observed',
        confidence: '89%',
        description: 'Custom PGP subkeys used to sign command payloads and prevent interception.',
        evidence: 'PGP key fingerprint 4A2B 7C8D... matched across forum posts & commits.',
        mitigation: 'Quarantine unrecognized PGP-signed executable scripts at perimeter.',
        detection: 'Detection of PGP ARMORED MESSAGE headers inside HTTP POST bodies.',
      },
    ],
  },
  {
    tacticId: 'TA0040',
    tacticName: 'Impact',
    techniques: [
      {
        id: 'T1486',
        name: 'Data Encrypted for Impact',
        subtechnique: 'T1486 - Ransomware Payload',
        status: 'Active',
        confidence: '94%',
        description: 'Double-extortion ransomware binaries executing ChaCha20-Poly1305 encryption.',
        evidence: 'DarkMarket extortion post threatening leak of 120GB target database.',
        mitigation: 'Maintain immutable offline backups and multi-region disaster recovery.',
        detection: 'Rapid file renaming activity with extension .phantom within 10 seconds.',
      },
      {
        id: 'T1490',
        name: 'Inhibit System Recovery',
        subtechnique: 'T1490 - Delete Shadow Copies',
        status: 'Mitigated',
        confidence: '88%',
        description: 'Execution of vssadmin.exe delete shadows /all /quiet to block restoration.',
        evidence: 'Command execution logged during sandbox dynamic behavior analysis.',
        mitigation: 'Restrict administrative privilege and lock VSS service control APIs.',
        detection: 'Process launch alert: vssadmin.exe with delete shadows flags.',
      },
    ],
  },
  {
    tacticId: 'TA0007',
    tacticName: 'Discovery',
    techniques: [
      {
        id: 'T1083',
        name: 'File Discovery',
        subtechnique: 'T1083 - File Search',
        status: 'Active',
        confidence: '91%',
        description: 'Scanning filesystems for sensitive extension patterns (.wallet, .key, .pgp, .pdf).',
        evidence: 'Automated script recursively scanning /Users and /AppData directories.',
        mitigation: 'Implement file integrity monitoring (FIM) and sensitive file canary traps.',
        detection: 'High-frequency directory traversal by unsigned process.',
      },
      {
        id: 'T1057',
        name: 'Process Discovery',
        subtechnique: 'T1057 - Process Scanning',
        status: 'Observed',
        confidence: '86%',
        description: 'Enumerating active system processes to detect security tools and sandbox environments.',
        evidence: 'Process list queries targeting Wireshark, x64dbg, and EDR services.',
        mitigation: 'Obfuscate security agent process names and apply self-defense drivers.',
        detection: 'EnumProcesses API calls from unverified memory space.',
      },
      {
        id: 'T1018',
        name: 'Remote System Discovery',
        subtechnique: 'T1018 - Network Ping Sweep',
        status: 'Mitigated',
        confidence: '82%',
        description: 'Probing internal subnets to identify high-value target databases and servers.',
        evidence: 'ARP scanning traffic captured on compromised gateway segment.',
        mitigation: 'Implement zero-trust network segmentation and microsegmentation rules.',
        detection: 'Sequential port scan across internal /24 subnet.',
      },
    ],
  },
]

export default function MitreAttackMatrix({ actorName = 'PhantomSilk' }) {
  const [selectedTechnique, setSelectedTechnique] = useState(null)
  const [statusFilter, setStatusFilter] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  // Helper for status badge colors
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Active':
        return 'bg-cyber-red/20 text-cyber-red border-cyber-red/40 shadow-[0_0_8px_rgba(255,0,64,0.3)]'
      case 'Observed':
        return 'bg-cyber-cyan/20 text-cyber-cyan border-cyber-cyan/40 shadow-[0_0_8px_rgba(0,212,255,0.3)]'
      case 'Mitigated':
        return 'bg-cyber-green/20 text-cyber-green border-cyber-green/40 shadow-[0_0_8px_rgba(0,255,65,0.3)]'
      default:
        return 'bg-gray-800 text-gray-400 border-gray-700'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Active':
        return <ShieldAlert className="w-3 h-3 text-cyber-red animate-pulse" />
      case 'Observed':
        return <Activity className="w-3 h-3 text-cyber-cyan" />
      case 'Mitigated':
        return <ShieldCheck className="w-3 h-3 text-cyber-green" />
      default:
        return <Info className="w-3 h-3 text-gray-400" />
    }
  }

  // Count metrics
  let totalTechs = 0
  let activeTechs = 0
  let observedTechs = 0
  let mitigatedTechs = 0

  defaultMitreData.forEach((col) => {
    col.techniques.forEach((t) => {
      totalTechs++
      if (t.status === 'Active') activeTechs++
      if (t.status === 'Observed') observedTechs++
      if (t.status === 'Mitigated') mitigatedTechs++
    })
  })

  return (
    <div className="space-y-6">
      {/* Component Header Banner */}
      <div className="cyber-glass p-5 rounded-xl border-l-4 border-l-cyber-cyan flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-cyber-cyan/10 rounded-xl border border-cyber-cyan/30 text-cyber-cyan">
            <Shield className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-white font-mono uppercase tracking-wider">
                MITRE ATT&CK® Threat Mapping Matrix
              </h2>
              <span className="px-2 py-0.5 rounded bg-cyber-red/20 text-cyber-red border border-cyber-red/40 text-[10px] font-mono font-bold">
                TACTICAL CTI
              </span>
            </div>
            <p className="text-xs text-gray-400 font-mono mt-0.5">
              Interactive adversary tactics, techniques & procedure (TTP) mapping for threat actor:{' '}
              <strong className="text-cyber-green">{actorName}</strong>
            </p>
          </div>
        </div>

        {/* Quick Filter & Metric Badges */}
        <div className="flex items-center gap-2 font-mono text-xs flex-wrap">
          <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center gap-2">
            <span className="text-gray-400">Total TTPs:</span>
            <span className="text-white font-bold">{totalTechs}</span>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-cyber-red/10 border border-cyber-red/30 text-cyber-red flex items-center gap-1.5 font-bold">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Active: {activeTechs}</span>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan flex items-center gap-1.5 font-bold">
            <Activity className="w-3.5 h-3.5" />
            <span>Observed: {observedTechs}</span>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-cyber-green/10 border border-cyber-green/30 text-cyber-green flex items-center gap-1.5 font-bold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Mitigated: {mitigatedTechs}</span>
          </div>
        </div>
      </div>

      {/* Control Bar: Filters & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-950/80 p-3.5 rounded-xl border border-slate-800 font-mono text-xs">
        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto">
          <span className="text-gray-400 flex items-center gap-1 mr-2 text-[11px]">
            <Filter className="w-3.5 h-3.5 text-cyber-cyan" /> Filter Status:
          </span>
          {['All', 'Active', 'Observed', 'Mitigated'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                statusFilter === status
                  ? 'bg-cyber-cyan/20 text-cyber-cyan border border-cyber-cyan/50 shadow-[0_0_10px_rgba(0,212,255,0.2)]'
                  : 'bg-slate-900 text-gray-400 hover:text-gray-200 border border-slate-800'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search technique ID or name..."
            className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-3 py-1.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyber-cyan font-mono"
          />
        </div>
      </div>

      {/* MITRE ATT&CK 5-Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {defaultMitreData.map((col) => {
          const filteredTechniques = col.techniques.filter((t) => {
            const matchesStatus = statusFilter === 'All' || t.status === statusFilter
            const matchesSearch =
              t.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
              t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              t.subtechnique.toLowerCase().includes(searchQuery.toLowerCase())
            return matchesStatus && matchesSearch
          })

          return (
            <div key={col.tacticId} className="flex flex-col space-y-3 bg-slate-950/70 rounded-xl p-3.5 border border-slate-800/80">
              {/* Column Header */}
              <div className="border-b border-slate-800 pb-2.5">
                <span className="text-[10px] font-mono font-bold text-cyber-cyan block tracking-wider uppercase">
                  {col.tacticId}
                </span>
                <h3 className="text-sm font-bold text-white font-mono flex items-center justify-between">
                  <span>{col.tacticName}</span>
                  <span className="text-xs px-1.5 py-0.5 rounded bg-slate-900 text-gray-400 border border-slate-800">
                    {filteredTechniques.length}
                  </span>
                </h3>
              </div>

              {/* Technique Cards */}
              <div className="space-y-2.5 flex-1 overflow-y-auto">
                {filteredTechniques.length === 0 ? (
                  <div className="p-4 text-center text-xs text-gray-500 font-mono italic bg-slate-900/40 rounded-lg border border-dashed border-slate-800">
                    No matching techniques
                  </div>
                ) : (
                  filteredTechniques.map((t) => {
                    const isSelected = selectedTechnique?.id === t.id
                    return (
                      <motion.div
                        key={t.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedTechnique(t)}
                        className={`p-3 rounded-lg border transition-all cursor-pointer font-mono space-y-2 relative ${
                          isSelected
                            ? 'bg-cyber-cyan/15 border-cyber-cyan shadow-[0_0_15px_rgba(0,212,255,0.25)]'
                            : 'bg-slate-900/90 border-slate-800 hover:border-slate-700 hover:bg-slate-850'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs font-bold text-cyber-yellow flex items-center gap-1">
                            {t.id}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-[9px] font-bold border flex items-center gap-1 ${getStatusBadge(t.status)}`}>
                            {getStatusIcon(t.status)}
                            {t.status}
                          </span>
                        </div>

                        <h4 className="text-xs font-bold text-white leading-snug line-clamp-1">
                          {t.name}
                        </h4>

                        <div className="flex items-center justify-between text-[10px] text-gray-400 pt-1 border-t border-slate-800/60">
                          <span>Confidence: <strong className="text-cyber-green">{t.confidence}</strong></span>
                          <ChevronRight className="w-3.5 h-3.5 text-cyber-cyan opacity-75" />
                        </div>
                      </motion.div>
                    )
                  })
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Interactive Technique Detail Inspector Modal / Drawer */}
      <AnimatePresence>
        {selectedTechnique && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedTechnique(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0b101b] border-2 border-cyber-cyan/60 rounded-xl p-6 max-w-2xl w-full shadow-[0_0_40px_rgba(0,212,255,0.2)] font-mono space-y-5"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between border-b border-slate-800 pb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2.5 py-0.5 rounded bg-cyber-yellow/20 text-cyber-yellow border border-cyber-yellow/40 font-bold text-xs">
                      {selectedTechnique.id}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded text-xs font-bold border flex items-center gap-1.5 ${getStatusBadge(selectedTechnique.status)}`}>
                      {getStatusIcon(selectedTechnique.status)}
                      {selectedTechnique.status}
                    </span>
                    <span className="text-xs text-gray-400">Confidence: <strong className="text-cyber-green">{selectedTechnique.confidence}</strong></span>
                  </div>
                  <h3 className="text-xl font-bold text-white">{selectedTechnique.name}</h3>
                  <p className="text-xs text-cyber-cyan font-bold">{selectedTechnique.subtechnique}</p>
                </div>
                <button
                  onClick={() => setSelectedTechnique(null)}
                  className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-gray-400 hover:text-white border border-slate-800 text-xs transition-colors cursor-pointer"
                >
                  ✕ Close
                </button>
              </div>

              {/* Description */}
              <div className="space-y-1.5 bg-slate-950 p-4 rounded-xl border border-slate-800">
                <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider block">
                  Technique Description
                </span>
                <p className="text-xs text-gray-200 leading-relaxed">{selectedTechnique.description}</p>
              </div>

              {/* Evidence & Detection Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-950 p-4 rounded-xl border border-cyber-red/30 space-y-2">
                  <span className="text-[10px] text-cyber-red uppercase font-bold tracking-wider flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5" /> Observed Evidence
                  </span>
                  <p className="text-xs text-gray-300 font-mono">{selectedTechnique.evidence}</p>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-cyber-cyan/30 space-y-2">
                  <span className="text-[10px] text-cyber-cyan uppercase font-bold tracking-wider flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5" /> Detection Logic (Sigma)
                  </span>
                  <p className="text-xs text-gray-300 font-mono">{selectedTechnique.detection}</p>
                </div>
              </div>

              {/* Mitigation Strategy */}
              <div className="bg-slate-950 p-4 rounded-xl border border-cyber-green/30 space-y-2">
                <span className="text-[10px] text-cyber-green uppercase font-bold tracking-wider flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" /> Law Enforcement & Enterprise Mitigation
                </span>
                <p className="text-xs text-gray-300 font-mono">{selectedTechnique.mitigation}</p>
              </div>

              {/* Actions Footer */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs">
                <a
                  href={`https://attack.mitre.org/techniques/${selectedTechnique.id.replace('.', '/')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-cyber-cyan hover:underline font-bold"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> View Official MITRE ATT&CK Page
                </a>
                <button
                  onClick={() => setSelectedTechnique(null)}
                  className="cyber-btn cyber-btn-cyan text-xs font-bold"
                >
                  Done Inspecting
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
