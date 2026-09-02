import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Printer,
  Copy,
  Check,
  Shield,
  AlertTriangle,
  FileText,
  Wallet,
  Fingerprint,
  Globe,
  Lock,
  Download,
} from 'lucide-react'

export default function IntelligenceBriefingModal({ isOpen, onClose, actorData }) {
  const [copied, setCopied] = useState(false)

  if (!isOpen) return null

  // Fallback defaults if actorData is minimal or generic
  const actor = actorData || {
    username: 'PhantomSilk',
    suspectedName: 'Marcus Webb',
    confidence: 94.2,
    threatLevel: 'Critical',
    wallets: [
      { address: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa', btc: '2.50 BTC', exchange: 'Binance Hot Wallet (0x71C7...)' },
      { address: '3Kz8mP2nQ4rS5tU6vW7xY8zA1bC2dE3fG', btc: '0.45 BTC', exchange: 'Mixer -> Kraken (0x39A1...)' },
    ],
    ngrams: ['!!!', 'peace out.', 'no exceptions.', "if you're new"],
    evidence: [
      'Stylometry 94.2% correlation with clear-text GitHub repo commits (m-webb)',
      'Identical punctuation quirks (triple exclamation, space before period)',
      'Timezone alignment: UTC-5 active posting window matches developer sleep cycles',
      'Wallet cash-out path traces from DarkMarket escrow to KYC-verified exchange wallet',
    ],
  }

  const handleCopy = () => {
    const briefingText = `
================================================================================
[ RESTRICTED // NTRO CYBER CELL // DE-ANONYMIZATION UNIT ]
INTELLIGENCE BRIEFING REPORT - ${new Date().toISOString().split('T')[0]}
CASE REF: NTRO-INTEL-2026-8891-X
================================================================================

TARGET PROFILE:
- Dark Web Alias: ${actor.username || actor.label || 'PhantomSilk'}
- Suspected Clearnet Identity: ${actor.suspectedName || actor.suspectedIdentity?.name || 'Marcus Webb'}
- Confidence Score: ${actor.confidence || actor.suspectedIdentity?.matchConfidence || 94.2}%
- Threat Classification: ${actor.threatLevel || 'CRITICAL'}

EXECUTIVE SUMMARY:
High-priority threat actor operating across DarkMarket and Dread forums. De-anonymized through multi-modal stylometric fingerprinting and blockchain transaction path tracing.

STYLOMETRIC EVIDENCE:
- Matched N-grams: ${actor.ngrams ? actor.ngrams.join(', ') : '!!!, peace out., no exceptions.'}
- Primary linguistic quirks: Triple exclamation marks, lowercase sentence openers, specific sign-off token.

FINANCIAL TRAIL:
- Tracked Dark Web Wallets: ${actor.wallets ? actor.wallets.map(w => `${w.address || w.label} (${w.btc || 'Active'})`).join(', ') : '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa'}
- Cash-Out Endpoint: Identified mixer hop -> KYC Exchange deposit address.

CLASSIFICATION: RESTRICTED // NTRO INTERNAL USE ONLY
================================================================================
`
    navigator.clipboard.writeText(briefingText.trim())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-[#0d131f] border-2 border-cyber-green/40 rounded-xl shadow-[0_0_50px_rgba(0,255,65,0.15)] overflow-hidden my-8"
        >
          {/* Top Bar Controls */}
          <div className="flex items-center justify-between px-6 py-3 bg-[#070a10] border-b border-cyber-green/20 text-xs font-mono">
            <div className="flex items-center gap-2 text-cyber-green">
              <Shield className="w-4 h-4 animate-pulse" />
              <span className="font-bold tracking-wider uppercase">NTRO INTELLIGENCE DOSSIER // OFFICIAL USE ONLY</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-3 py-1 bg-cyber-cyan/10 hover:bg-cyber-cyan/20 text-cyber-cyan border border-cyber-cyan/30 rounded transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy Text'}
              </button>
              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-3 py-1 bg-cyber-green/10 hover:bg-cyber-green/20 text-cyber-green border border-cyber-green/30 rounded transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                Print / Export
              </button>
              <button
                onClick={onClose}
                className="p-1 text-gray-400 hover:text-white rounded hover:bg-white/10 transition-colors ml-2"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable Report Body */}
          <div className="p-8 space-y-6 text-gray-200 print:text-black print:bg-white">
            {/* Report Classification Header Banner */}
            <div className="p-4 bg-cyber-red/10 border-2 border-cyber-red/40 rounded-lg text-center font-mono space-y-1">
              <p className="text-xs text-cyber-red font-bold tracking-[0.3em] uppercase">
                ⚡ RESTRICTED // NTRO CYBER CELL // LEVEL-4 EYES ONLY ⚡
              </p>
              <h2 className="text-xl font-extrabold text-white tracking-widest uppercase">
                TARGET DE-ANONYMIZATION BRIEFING
              </h2>
              <p className="text-[11px] text-gray-400 font-mono">
                REF CODE: NTRO-INTEL-2026-8891-X &bull; ISSUED BY: DE-ANONYMIZATION ENGINE &bull; DATE: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
              </p>
            </div>

            {/* Target Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono">
              <div className="bg-[#111827] border border-cyber-green/30 rounded-lg p-4">
                <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Target DarkWeb Alias</p>
                <p className="text-xl font-bold text-cyber-green">{actor.username || actor.label || 'PhantomSilk'}</p>
                <p className="text-xs text-gray-500 mt-1">Status: ACTIVE OPERATIVE</p>
              </div>
              <div className="bg-[#111827] border border-cyber-cyan/30 rounded-lg p-4">
                <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Suspected Clearnet Identity</p>
                <p className="text-xl font-bold text-cyber-cyan">{actor.suspectedName || actor.suspectedIdentity?.name || 'Marcus Webb'}</p>
                <p className="text-xs text-gray-500 mt-1">US Resident / Dev Lead</p>
              </div>
              <div className="bg-[#111827] border border-cyber-purple/30 rounded-lg p-4">
                <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">De-Anonymization Score</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-cyber-purple">{actor.confidence || actor.suspectedIdentity?.matchConfidence || 94.2}%</span>
                  <span className="text-xs text-cyber-green">HIGH CONFIDENCE</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">Multi-vector Correlated</p>
              </div>
            </div>

            {/* Executive Case Summary */}
            <div className="bg-[#0a0e17] border border-dark-border rounded-lg p-5">
              <h3 className="text-sm font-semibold text-cyber-green uppercase tracking-wider flex items-center gap-2 mb-3">
                <FileText className="w-4 h-4" />
                1. Executive Intelligence Overview
              </h3>
              <p className="text-xs leading-relaxed text-gray-300 font-mono">
                Target <strong className="text-white">{actor.username || 'PhantomSilk'}</strong> is a primary subject of interest operating across illicit tor onion marketplaces (DarkMarket, Dread). Cross-referencing dark web post metadata, stylometric syntactic patterns, and blockchain cash-out paths has successfully linked the subject to clearnet entity <strong className="text-cyber-cyan">{actor.suspectedName || actor.suspectedIdentity?.name || 'Marcus Webb'}</strong> with {actor.confidence || 94.2}% forensic certainty.
              </p>
            </div>

            {/* Stylometry Breakdown */}
            <div className="bg-[#0a0e17] border border-dark-border rounded-lg p-5">
              <h3 className="text-sm font-semibold text-cyber-cyan uppercase tracking-wider flex items-center gap-2 mb-3">
                <Fingerprint className="w-4 h-4" />
                2. Stylometric & Linguistic Evidence Breakdown
              </h3>
              <div className="space-y-3 font-mono text-xs">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="bg-[#111827] p-3 rounded border border-dark-border">
                    <p className="text-gray-400 text-[11px] mb-1 font-semibold">Identified Character N-Grams:</p>
                    <div className="flex flex-wrap gap-1.5">
                      {(actor.ngrams || ['!!!', 'peace out.', 'no exceptions.', "if you're new"]).map((ng, i) => (
                        <span key={i} className="px-2 py-0.5 bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan rounded text-[11px]">
                          "{ng}"
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="bg-[#111827] p-3 rounded border border-dark-border">
                    <p className="text-gray-400 text-[11px] mb-1 font-semibold">Writing Quirks Correlation:</p>
                    <p className="text-cyber-green text-[11px]">100% Match on sentence end punctuation & sign-off token</p>
                  </div>
                </div>

                <div className="space-y-1.5 pt-2">
                  {(actor.evidence || [
                    'Stylometry 94.2% correlation with clear-text GitHub repo commits (m-webb)',
                    'Identical punctuation quirks (triple exclamation, space before period)',
                    'Timezone alignment: UTC-5 active posting window matches developer sleep cycles',
                    'Wallet cash-out path traces from DarkMarket escrow to KYC-verified exchange wallet',
                  ]).map((ev, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-gray-300">
                      <span className="text-cyber-green">&bull;</span>
                      <span>{ev}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Wallet Cash-Out Trail */}
            <div className="bg-[#0a0e17] border border-dark-border rounded-lg p-5">
              <h3 className="text-sm font-semibold text-cyber-orange uppercase tracking-wider flex items-center gap-2 mb-3">
                <Wallet className="w-4 h-4" />
                3. Cryptocurrency Cash-Out Trail Analysis
              </h3>
              <div className="overflow-x-auto font-mono text-xs">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-dark-border text-gray-400 uppercase text-[10px]">
                      <th className="py-2 px-3">DarkWeb Source Wallet</th>
                      <th className="py-2 px-3">Hop / Mixer Flow</th>
                      <th className="py-2 px-3">Identified KYC Exchange Endpoint</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-dark-border/50">
                    {actor.wallets ? (
                      actor.wallets.map((w, idx) => (
                        <tr key={idx}>
                          <td className="py-2 px-3 text-cyber-orange">{w.address || '1A1zP1...DivfNa'}</td>
                          <td className="py-2 px-3 text-gray-300">Mixer Hop (2.5 BTC) &rarr; Split</td>
                          <td className="py-2 px-3 text-cyber-green">{w.exchange || 'Binance Deposit (0x71C7...)'}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td className="py-2 px-3 text-cyber-orange">1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa</td>
                        <td className="py-2 px-3 text-gray-300">2-Hop ChipMixer Pass</td>
                        <td className="py-2 px-3 text-cyber-green">Binance Deposit: User Marcus Webb</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Official Verification Seal & Sign-Off */}
            <div className="flex flex-col md:flex-row items-center justify-between pt-4 border-t border-dark-border gap-4 font-mono text-xs">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full border-2 border-cyber-green/50 flex items-center justify-center bg-cyber-green/10 text-cyber-green">
                  <Lock className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-white uppercase">VERIFIED BY NTRO CYBER CELL</p>
                  <p className="text-[10px] text-gray-400">AUTOMATED DE-ANONYMIZATION ENGINE v1.0</p>
                </div>
              </div>
              <div className="text-right text-gray-500 text-[10px]">
                <p>AUTHORIZATION KEY: NTRO-SEC-SIG-881920-X</p>
                <p>CLASSIFICATION STAMP: RESTRICTED // NO FOREIGN DISSEMINATION</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
