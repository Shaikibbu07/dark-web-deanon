import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FileText,
  Download,
  Search,
  Shield,
  Clock,
  UserCheck,
  Terminal,
  Key,
  Filter,
  CheckCircle,
  X,
  Lock,
} from 'lucide-react'

// Recent SOC Analyst Actions audit log records
const initialAuditLogs = [
  {
    id: 'LOG-99401',
    timestamp: '2 min ago',
    fullTime: '2026-09-02 12:24:25 UTC',
    analyst: 'Senior Analyst (RA-4092)',
    role: 'Tier-3 Cyber Intelligence Lead',
    action: 'Searched IP 198.51.100.42 in Shodan C2 Leak Registry',
    category: 'Search & OSINT',
    status: 'SUCCESS',
    ip: '10.240.4.12',
  },
  {
    id: 'LOG-99402',
    timestamp: '15 min ago',
    fullTime: '2026-09-02 12:11:10 UTC',
    analyst: 'Legal Cyber Liaison (LC-102)',
    role: 'Law Enforcement Compliance Officer',
    action: 'Generated Sec 91 CrPC Subpoena for Binance Exchange Deposit Wallet #BN-88392-UK',
    category: 'Subpoena & Legal Dossier',
    status: 'VERIFIED',
    ip: '10.240.4.88',
  },
  {
    id: 'LOG-99403',
    timestamp: '1 hr ago',
    fullTime: '2026-09-02 11:26:00 UTC',
    analyst: 'CTI Specialist (CT-881)',
    role: 'Threat Intelligence Lead',
    action: 'Exported STIX 2.1 CTI Bundle for PhantomSilk',
    category: 'Data Export',
    status: 'COMPLETED',
    ip: '10.240.4.15',
  },
  {
    id: 'LOG-99404',
    timestamp: '2 hrs ago',
    fullTime: '2026-09-02 10:26:00 UTC',
    analyst: 'AI Forensic Specialist (FS-303)',
    role: 'Stylometry Data Scientist',
    action: 'Ran AI Stylometry writeprint match (94.2% confidence linking PhantomSilk to Marcus Webb)',
    category: 'AI Model Execution',
    status: 'MATCHED',
    ip: '10.240.4.30',
  },
  {
    id: 'LOG-99405',
    timestamp: '3 hrs ago',
    fullTime: '2026-09-02 09:26:00 UTC',
    analyst: 'Blockchain Forensic Analyst (BF-771)',
    role: 'Crypto Analyst',
    action: 'Executed Peeling Chain Analysis on Mixer Input 3Kz8mP2n... (2.5 BTC target deposit)',
    category: 'Crypto Tracking',
    status: 'SUCCESS',
    ip: '10.240.4.52',
  },
  {
    id: 'LOG-99406',
    timestamp: '4 hrs ago',
    fullTime: '2026-09-02 08:26:00 UTC',
    analyst: 'Senior Analyst (RA-4092)',
    role: 'Tier-3 Cyber Intelligence Lead',
    action: 'Triggered DarkMarket Tor Onion Forum Scraper Batch #892',
    category: 'OSINT Scraping',
    status: 'EXECUTED',
    ip: '10.240.4.12',
  },
  {
    id: 'LOG-99407',
    timestamp: '6 hrs ago',
    fullTime: '2026-09-02 06:26:00 UTC',
    analyst: 'SOC Commander (NTRO-01)',
    role: 'Chief Security Officer',
    action: 'Approved High Confidence Law Enforcement De-Anonymization Warrant Dossier',
    category: 'Compliance & Audit',
    status: 'APPROVED',
    ip: '10.240.4.01',
  },
]

export default function AuditLogModal({ isOpen, onClose }) {
  const [logs] = useState(initialAuditLogs)
  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')

  if (!isOpen) return null

  const categories = [
    'All',
    'Search & OSINT',
    'Subpoena & Legal Dossier',
    'Data Export',
    'AI Model Execution',
    'Crypto Tracking',
  ]

  const filteredLogs = logs.filter((log) => {
    const matchesCategory = categoryFilter === 'All' || log.category === categoryFilter
    const matchesSearch =
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.analyst.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.id.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  // Download CSV function
  const downloadCsvAuditLog = () => {
    const headers = ['Log ID', 'Timestamp', 'UTC Time', 'Analyst Name & ID', 'Role', 'Category', 'Action Summary', 'Status', 'IP Address']
    const rows = logs.map((l) => [
      l.id,
      l.timestamp,
      l.fullTime,
      `"${l.analyst.replace(/"/g, '""')}"`,
      `"${l.role.replace(/"/g, '""')}"`,
      `"${l.category.replace(/"/g, '""')}"`,
      `"${l.action.replace(/"/g, '""')}"`,
      l.status,
      l.ip,
    ])

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')

    const encodedUri = encodeURI(csvContent)
    const link = document.createElement('a')
    link.setAttribute('href', encodedUri)
    link.setAttribute('download', `enterprise_soc_audit_logs_${new Date().toISOString().slice(0, 10)}.csv`)
    document.body.appendChild(link)
    link.click()
    link.remove()
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="bg-[#080d1a] border-2 border-cyber-green/50 rounded-xl max-w-4xl w-full p-6 shadow-[0_0_50px_rgba(0,255,65,0.2)] font-mono space-y-5 max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="flex items-start justify-between border-b border-slate-800 pb-4 flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-cyber-green/10 rounded-xl border border-cyber-green/30 text-cyber-green">
                <FileText className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-bold text-white uppercase tracking-wider">
                    Enterprise SOC Audit Logging System
                  </h2>
                  <span className="px-2 py-0.5 rounded bg-cyber-green/20 text-cyber-green border border-cyber-green/40 text-[10px] font-bold">
                    ISO/IEC 27001 COMPLIANT
                  </span>
                </div>
                <p className="text-xs text-gray-400 mt-0.5">
                  Immutable forensic audit trail recording analyst queries, subpoena generation, and AI model executions
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-gray-400 hover:text-white border border-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Controls: Category Filter, Search, Download CSV */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 flex-shrink-0 bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs">
            <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
              <span className="text-gray-400 flex items-center gap-1 text-[11px] flex-shrink-0">
                <Filter className="w-3.5 h-3.5 text-cyber-green" /> Filter:
              </span>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="bg-slate-900 text-white border border-slate-800 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-cyber-green text-xs font-mono"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-60">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search log action or analyst..."
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-8 pr-2.5 py-1.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyber-green font-mono"
                />
              </div>

              <button
                onClick={downloadCsvAuditLog}
                className="cyber-btn cyber-btn-green text-xs font-bold py-1.5 px-3 flex items-center gap-1.5 flex-shrink-0"
                title="Download CSV Audit Logs"
              >
                <Download className="w-4 h-4" />
                <span>Export CSV</span>
              </button>
            </div>
          </div>

          {/* Audit Logs List Container */}
          <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
            {filteredLogs.length === 0 ? (
              <div className="p-8 text-center text-xs text-gray-500 italic bg-slate-950 rounded-xl border border-slate-800">
                No audit log entries match your search criteria.
              </div>
            ) : (
              filteredLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-3.5 bg-slate-950/90 rounded-xl border border-slate-800/80 hover:border-cyber-green/40 transition-all space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap font-mono">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-gray-500 px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800">
                        {log.id}
                      </span>
                      <span className="text-cyber-green font-bold flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-cyber-green" />
                        {log.timestamp}
                      </span>
                      <span className="text-gray-500 text-[11px]">({log.fullTime})</span>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyber-cyan/10 text-cyber-cyan border border-cyber-cyan/30">
                      {log.category}
                    </span>
                  </div>

                  <p className="text-white font-bold text-xs pl-0.5 border-l-2 border-cyber-green/60 pl-2">
                    {log.action}
                  </p>

                  <div className="flex items-center justify-between text-[11px] text-gray-400 pt-1 border-t border-slate-900 font-mono">
                    <span className="flex items-center gap-1.5">
                      <UserCheck className="w-3.5 h-3.5 text-cyber-green" />
                      <strong className="text-gray-200">{log.analyst}</strong>
                      <span className="text-gray-500">({log.role})</span>
                    </span>
                    <span className="text-gray-500">Analyst IP: {log.ip}</span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Note */}
          <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-gray-400 flex-shrink-0 font-mono">
            <span className="flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-cyber-green" />
              Cryptographically signed append-only audit trail
            </span>
            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-gray-300 hover:text-white border border-slate-800 font-bold transition-colors cursor-pointer"
            >
              Close Log Viewer
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
