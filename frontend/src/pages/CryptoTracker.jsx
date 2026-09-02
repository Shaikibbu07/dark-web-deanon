import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'
import {
  Search,
  AlertTriangle,
  ArrowRight,
  Bitcoin,
  Shield,
  Eye,
  Clock,
  Wallet,
  TrendingUp,
  Layers,
  Copy,
  Check,
  Activity,
  Zap,
  RefreshCw,
  Sliders,
  ChevronRight,
  Info,
  ExternalLink,
  FileText,
  Lock,
  Coins,
  Cpu,
  X,
  Download,
  Building,
} from 'lucide-react'

// Preset wallet options
const presetWallets = [
  { label: 'PhantomSilk Primary Vendor', address: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa', chain: 'btc' },
  { label: 'Wasabi Mixer Pool Input', address: '3Kz8Pq9vL21mXw7bR45kNy890Pq', chain: 'btc' },
  { label: 'Binance Hot Wallet KYC Exit', address: 'bc1qbinanceexit99482710485720193', chain: 'btc' },
  { label: 'Monero Stealth Vault (XMR)', address: '888tNkZrPN6JsE2p...8sK7X', chain: 'xmr' },
  { label: 'Ethereum Tornado Cash Mixer (ETH)', address: '0xd90e2f925DA726b50C4Ed8D0Fb90Ad053324F31b', chain: 'eth' },
]

// Flow nodes data for BTC visualizer
const flowNodes = [
  {
    id: 'source',
    label: '1A1z...DivfNa',
    fullAddress: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
    badge: 'Dark Web Vendor',
    sublabel: 'PhantomSilk Escrow',
    amount: '2.5000 BTC',
    risk: 'Critical',
    riskScore: 98,
    x: 40,
    y: 110,
    width: 170,
    height: 95,
    color: '#ff0040',
    typeBg: 'rgba(255, 0, 64, 0.15)',
    typeBorder: 'rgba(255, 0, 64, 0.5)',
    details: 'Primary vendor payout wallet linked to SilkRoad sub-market "PhantomSilk". Multi-sig escrow deposit.',
  },
  {
    id: 'mixer_in',
    label: '3Kz8...Pq9v',
    fullAddress: '3Kz8Pq9vL21mXw7bR45kNy890Pq',
    badge: 'Tumbler Node',
    sublabel: 'Wasabi CoinJoin Vault',
    amount: '2.5000 BTC',
    risk: 'High',
    riskScore: 89,
    x: 270,
    y: 110,
    width: 170,
    height: 95,
    color: '#fbbf24',
    typeBg: 'rgba(251, 191, 36, 0.15)',
    typeBorder: 'rgba(251, 191, 36, 0.5)',
    details: 'Central mixing node. Equalizer split protocol triggered with 3-way fan-out pattern.',
  },
  {
    id: 'split1',
    label: '1Mx7...Rw2',
    fullAddress: '1Mx7Rw2bN98kP45L12vXq34',
    badge: 'Splitter Node A',
    sublabel: 'Hop 1 Peeling Sub-chain',
    amount: '0.8333 BTC',
    risk: 'Medium',
    riskScore: 65,
    x: 500,
    y: 25,
    width: 160,
    height: 85,
    color: '#f97316',
    typeBg: 'rgba(249, 115, 22, 0.15)',
    typeBorder: 'rgba(249, 115, 22, 0.5)',
    details: 'Intermediate peeling chain output. Held for 37 minutes to obfuscate temporal signatures.',
  },
  {
    id: 'split2',
    label: '1Ny9...Sx3',
    fullAddress: '1Ny9Sx3mK76vQ12W89zPy78',
    badge: 'Splitter Node B',
    sublabel: 'Hop 1 Peeling Sub-chain',
    amount: '0.8333 BTC',
    risk: 'Medium',
    riskScore: 65,
    x: 500,
    y: 125,
    width: 160,
    height: 85,
    color: '#f97316',
    typeBg: 'rgba(249, 115, 22, 0.15)',
    typeBorder: 'rgba(249, 115, 22, 0.5)',
    details: 'Intermediate peeling chain output. Passed through 2 dummy UTXO transactions.',
  },
  {
    id: 'split3',
    label: '1Pz2...Ty4',
    fullAddress: '1Pz2Ty4jR54tL89M32xVw11',
    badge: 'Splitter Node C',
    sublabel: 'Hop 1 Peeling Sub-chain',
    amount: '0.8334 BTC',
    risk: 'Medium',
    riskScore: 65,
    x: 500,
    y: 225,
    width: 160,
    height: 85,
    color: '#f97316',
    typeBg: 'rgba(249, 115, 22, 0.15)',
    typeBorder: 'rgba(249, 115, 22, 0.5)',
    details: 'Intermediate peeling chain output. Combined with small dust inputs before recombination.',
  },
  {
    id: 'recombine',
    label: '1Qr5...Uz5',
    fullAddress: '1Qr5Uz5kP99wT12X45yM66',
    badge: 'Tumbler Pool',
    sublabel: 'Recombination Collector',
    amount: '2.4991 BTC',
    risk: 'High',
    riskScore: 82,
    x: 710,
    y: 110,
    width: 170,
    height: 95,
    color: '#a855f7',
    typeBg: 'rgba(168, 85, 247, 0.15)',
    typeBorder: 'rgba(168, 85, 247, 0.5)',
    details: 'Recombination wallet gathering funds from 3 split paths minus 0.0009 BTC tumbler fee.',
  },
  {
    id: 'exchange',
    label: 'bc1q...Exit',
    fullAddress: 'bc1qbinanceexit99482710485720193',
    badge: 'Binance KYC Exit',
    sublabel: 'Deposit Wallet #4092',
    amount: '2.4982 BTC',
    risk: 'Low',
    riskScore: 24,
    x: 930,
    y: 110,
    width: 170,
    height: 95,
    color: '#00ff41',
    typeBg: 'rgba(0, 255, 65, 0.15)',
    typeBorder: 'rgba(0, 255, 65, 0.5)',
    details: 'KYC Exchange Deposit Wallet tied to Binance Account ID #BN-88392-UK.',
  },
]

// Flow connections
const flowEdges = [
  { id: 'edge-1', from: 'source', to: 'mixer_in', amount: '2.5000 BTC', color: '#ff0040' },
  { id: 'edge-2', from: 'mixer_in', to: 'split1', amount: '0.8333 BTC', color: '#fbbf24' },
  { id: 'edge-3', from: 'mixer_in', to: 'split2', amount: '0.8333 BTC', color: '#fbbf24' },
  { id: 'edge-4', from: 'mixer_in', to: 'split3', amount: '0.8334 BTC', color: '#fbbf24' },
  { id: 'edge-5', from: 'split1', to: 'recombine', amount: '0.8330 BTC', color: '#f97316' },
  { id: 'edge-6', from: 'split2', to: 'recombine', amount: '0.8330 BTC', color: '#f97316' },
  { id: 'edge-7', from: 'split3', to: 'recombine', amount: '0.8331 BTC', color: '#f97316' },
  { id: 'edge-8', from: 'recombine', to: 'exchange', amount: '2.4982 BTC', color: '#a855f7' },
]

const transactionHistory = [
  {
    timestamp: '2024-01-15 02:34:12',
    from: '1A1z...DivfNa',
    to: '3Kz8...Pq9v',
    amount: 2.5,
    fee: 0.0003,
    type: 'Vendor Transfer',
    typeColor: 'text-cyber-red',
    status: 'Confirmed',
  },
  {
    timestamp: '2024-01-15 02:35:01',
    from: '3Kz8...Pq9v',
    to: '1Mx7...Rw2',
    amount: 0.8333,
    fee: 0.0001,
    type: 'Tumbler Fan-Out 1',
    typeColor: 'text-cyber-yellow',
    status: 'Confirmed',
  },
  {
    timestamp: '2024-01-15 02:35:05',
    from: '3Kz8...Pq9v',
    to: '1Ny9...Sx3',
    amount: 0.8333,
    fee: 0.0001,
    type: 'Tumbler Fan-Out 2',
    typeColor: 'text-cyber-yellow',
    status: 'Confirmed',
  },
  {
    timestamp: '2024-01-15 02:35:09',
    from: '3Kz8...Pq9v',
    to: '1Pz2...Ty4',
    amount: 0.8334,
    fee: 0.0001,
    type: 'Tumbler Fan-Out 3',
    typeColor: 'text-cyber-yellow',
    status: 'Confirmed',
  },
  {
    timestamp: '2024-01-15 03:12:44',
    from: '1Mx7...Rw2',
    to: '1Qr5...Uz5',
    amount: 0.8330,
    fee: 0.0003,
    type: 'Pool Recombine A',
    typeColor: 'text-cyber-purple',
    status: 'Confirmed',
  },
  {
    timestamp: '2024-01-15 04:01:55',
    from: '1Qr5...Uz5',
    to: 'bc1q...Exit',
    amount: 2.4982,
    fee: 0.0009,
    type: 'Exchange Exit',
    typeColor: 'text-cyber-green',
    status: 'KYC Flagged',
  },
]

// Monero XMR Data
const moneroStealthData = {
  primaryStealthAddress: '888tNkZrPN6JsE2p4...kL9sK7X',
  untraceabilityScore: 98.4,
  ringSize: 16, // Decoys per transaction
  ringCTType: 'Bulletproofs+ (MLSAG)',
  keyImages: [
    { keyImage: '0x9fa12b...44e1', txHash: '0x4e8a...901f', decoyOutputs: 16, matchConfidence: 'Heuristic Match 89%' },
    { keyImage: '0x1c448f...99bc', txHash: '0x7b23...11c4', decoyOutputs: 16, matchConfidence: 'Heuristic Match 92%' },
    { keyImage: '0x7e881d...33ab', txHash: '0x3f99...22e8', decoyOutputs: 16, matchConfidence: 'Probable Real Output 84%' },
  ],
  decoyAnalysis: [
    { outputPubKey: '0x882a...911e', blockHeight: 2894102, isSpentProbable: false, label: 'Decoy Output #1' },
    { outputPubKey: '0x4f12...55b2', blockHeight: 2894108, isSpentProbable: true, label: 'Target Real Spend' },
    { outputPubKey: '0x991b...77c1', blockHeight: 2894115, isSpentProbable: false, label: 'Decoy Output #2' },
  ],
}

// Ethereum Smart Contract Flow Data
const ethContractData = {
  contractAddress: '0xd90e2f925DA726b50C4Ed8D0Fb90Ad053324F31b',
  protocol: 'Tornado Cash 100 ETH Pool / Railgun ZK-Vault',
  tokenType: 'ERC-20 (USDT / USDC / WETH)',
  zkProofVerified: true,
  txs: [
    { hash: '0x7a89f...21c', from: '0xPhantom...Vendor', to: 'Tornado 100 ETH Vault', amount: '100.0 ETH', action: 'Deposit (ZK Commitment)' },
    { hash: '0x3b12a...98f', from: 'Tornado 100 ETH Vault', to: 'Uniswap V3 Router', amount: '99.75 ETH', action: 'Withdrawal (Nullifier Hash)' },
    { hash: '0x9c44e...55d', from: 'Uniswap V3 Router', to: '0xBinance...Exit', amount: '342,150 USDT', action: 'DEX Swap to Stablecoin' },
  ],
}

export default function CryptoTracker() {
  const [activeChain, setActiveChain] = useState('btc') // 'btc', 'xmr', 'eth'
  const [searchAddress, setSearchAddress] = useState('1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa')
  const [selectedNodeId, setSelectedNodeId] = useState('source')
  const [copiedAddress, setCopiedAddress] = useState(null)
  const [isTracing, setIsTracing] = useState(false)
  const [showSubpoenaModal, setShowSubpoenaModal] = useState(false)
  const [subpoenaCopied, setSubpoenaCopied] = useState(false)

  const selectedNode = flowNodes.find((n) => n.id === selectedNodeId) || flowNodes[0]

  const handleCopy = (text, e) => {
    if (e) e.stopPropagation()
    navigator.clipboard.writeText(text)
    setCopiedAddress(text)
    setTimeout(() => setCopiedAddress(null), 2000)
  }

  const handleTrace = () => {
    setIsTracing(true)
    setTimeout(() => {
      setIsTracing(false)
    }, 800)
  }

  const connectedEdges = flowEdges.filter(
    (e) => e.from === selectedNodeId || e.to === selectedNodeId
  )
  const connectedNodeIds = new Set([
    selectedNodeId,
    ...connectedEdges.map((e) => e.from),
    ...connectedEdges.map((e) => e.to),
  ])

  const score = selectedNode.riskScore
  const radius = 52
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (score / 100) * circumference

  // Exchange KYC Subpoena Template Generator
  const subpoenaText = `OFFICIAL LAW ENFORCEMENT LEGAL REQUEST & KYC SUBPOENA NOTICE
Ref ID: SUB-2026-NTRO-8849-EX
Date: 02 September 2026
Authority: National Technical Research Organisation (NTRO) / Cyber Crime Cell

TO:
Binance Holdings Ltd. - Compliance & Law Enforcement Response Unit
Legal Department / KYC Investigations Division

SUBJECT: EMERGENCY SUBPOENA FOR ACCOUNT & DEPOSIT IDENTIFICATION
Target Deposit Wallet Address: ${selectedNode.fullAddress || 'bc1qbinanceexit99482710485720193'}
Target Account ID: #BN-88392-UK (Flagged Deposit Node)

INCIDENT SUMMARY & FORENSIC EVIDENCE:
1. Forensic blockchain tracing by GMV-DF Has identified a multi-hop money laundering sequence originating from Dark Web Vendor "PhantomSilk".
2. Funds totaling 2.5000 BTC were processed through Wasabi 2.0 CoinJoin Mixer (Node 3Kz8...Pq9v) across 3 parallel peeling chains.
3. Funds recombined at wallet 1Qr5...Uz5 and immediately deposited into Binance Deposit Address ${selectedNode.fullAddress}.

DEMANDED INFORMATION (UNDER STATUTORY REGULATORY POWERS):
Pursuant to Section 91 CrPC / International AML Cooperation Directives, you are required to produce:
[x] Full KYC Verification Profile (Full Legal Name, Passport/Gov ID, DOB, Registered Address)
[x] IP Connection & Access Logs (Including WebRTC, Session Tokens, User-Agent, Geolocation)
[x] Linked Fiat Bank Account Details & Withdrawal Destinations
[x] Full Account Transaction History for the past 24 months

NOTICE OF NON-DISCLOSURE (GAG ORDER):
You are strictly prohibited from notifying the account holder regarding this inquiry. Any disclosure may jeopardize an active criminal investigation.

Authorized Officer Signature:
Commanding Officer, NTRO Cyber Intelligence Division
Security Clearance: LEVEL 5 (CLASSIFIED)`

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-white flex items-center gap-3">
              <Bitcoin className="w-7 h-7 text-cyber-orange animate-pulse" />
              Crypto Tracker & Multi-Chain Flow Visualizer
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-cyber-green/10 text-cyber-green border border-cyber-green/40 flex items-center gap-1.5 pulse-live">
              <span className="w-2 h-2 rounded-full bg-cyber-green" />
              MAINNET MEMPOOL LIVE
            </span>
          </div>
          <p className="text-gray-400 text-sm mt-1 font-mono">
            BTC transaction tracing, Monero stealth address unmixing, ETH smart contract flow & exchange KYC subpoena generation
          </p>
        </div>

        {/* Action Button: Generate Exchange KYC Subpoena Notice */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowSubpoenaModal(true)}
            className="cyber-btn cyber-btn-cyan flex items-center gap-2 text-xs font-bold py-2.5 px-4 rounded-xl shadow-lg border border-cyan-400/40"
          >
            <FileText className="w-4 h-4 text-cyber-cyan" />
            📜 Generate Exchange KYC Subpoena Notice
          </button>
        </div>
      </div>

      {/* Multi-Chain Asset Switcher Tabs (NEW REQUIREMENT) */}
      <div className="cyber-glass p-2 rounded-xl flex items-center gap-2 font-mono text-xs border border-slate-800">
        <button
          onClick={() => setActiveChain('btc')}
          className={`flex-1 py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 font-bold transition-all ${
            activeChain === 'btc'
              ? 'bg-cyber-orange/20 text-cyber-orange border border-cyber-orange/40 shadow-[0_0_15px_rgba(251,191,36,0.3)]'
              : 'text-gray-400 hover:text-white bg-slate-900/60 hover:bg-slate-800 border border-transparent'
          }`}
        >
          <Bitcoin className="w-4 h-4 text-cyber-orange" />
          Bitcoin (BTC) — Multi-Hop Flow
        </button>

        <button
          onClick={() => setActiveChain('xmr')}
          className={`flex-1 py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 font-bold transition-all ${
            activeChain === 'xmr'
              ? 'bg-orange-500/20 text-orange-400 border border-orange-500/40 shadow-[0_0_15px_rgba(249,115,22,0.3)]'
              : 'text-gray-400 hover:text-white bg-slate-900/60 hover:bg-slate-800 border border-transparent'
          }`}
        >
          <Lock className="w-4 h-4 text-orange-400" />
          Monero (XMR) — Stealth Address Analysis
        </button>

        <button
          onClick={() => setActiveChain('eth')}
          className={`flex-1 py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 font-bold transition-all ${
            activeChain === 'eth'
              ? 'bg-cyber-cyan/20 text-cyber-cyan border border-cyber-cyan/40 shadow-[0_0_15px_rgba(0,212,255,0.3)]'
              : 'text-gray-400 hover:text-white bg-slate-900/60 hover:bg-slate-800 border border-transparent'
          }`}
        >
          <Coins className="w-4 h-4 text-cyber-cyan" />
          Ethereum (ETH) — Smart Contract Flow
        </button>
      </div>

      {/* Search & Quick Select Bar */}
      <div className="cyber-glass p-4 rounded-xl space-y-3">
        <div className="flex flex-col md:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cyber-green" />
            <input
              type="text"
              value={searchAddress}
              onChange={(e) => setSearchAddress(e.target.value)}
              placeholder="Enter wallet address, contract address, or transaction hash..."
              className="cyber-input pl-10 font-mono text-sm border-emerald-500/30 focus:border-cyber-green"
            />
          </div>
          <button
            onClick={handleTrace}
            disabled={isTracing}
            className="cyber-btn cyber-btn-green flex items-center justify-center gap-2 w-full md:w-auto px-6 py-2 text-sm font-bold tracking-wider uppercase"
          >
            {isTracing ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Tracing...
              </>
            ) : (
              <>
                <Eye className="w-4 h-4" />
                Trace Asset Chain
              </>
            )}
          </button>
        </div>

        {/* Quick Presets */}
        <div className="flex items-center gap-2 flex-wrap text-xs font-mono">
          <span className="text-gray-400 font-semibold">Quick Targets:</span>
          {presetWallets.map((pw, idx) => (
            <button
              key={idx}
              onClick={() => {
                setSearchAddress(pw.address)
                setActiveChain(pw.chain)
              }}
              className="px-2.5 py-1 rounded bg-slate-800/80 hover:bg-slate-700 text-cyan-300 hover:text-white border border-cyan-500/20 transition-colors"
            >
              {pw.label}
            </button>
          ))}
        </div>
      </div>

      {/* CHAIN CONTENT SWITCHER */}
      {activeChain === 'btc' && (
        <>
          {/* Top Banner Alert & Vibrant Risk Heat Meter */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 cyber-glass p-5 rounded-xl border-l-4 border-l-cyber-yellow relative overflow-hidden flex flex-col justify-between">
              <div className="absolute top-0 right-0 p-3 opacity-10">
                <Shield className="w-40 h-40 text-cyber-yellow" />
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-cyber-yellow animate-bounce" />
                    <span className="text-cyber-yellow font-bold text-sm tracking-wider uppercase font-mono">
                      Mixer Heuristic Alert & Multi-Hop Fan-Out Detected
                    </span>
                  </div>
                  <span className="text-xs font-mono px-2.5 py-1 rounded bg-cyber-yellow/20 text-cyber-yellow border border-cyber-yellow/40 font-bold">
                    HIGH ANONYMIZATION SCORE
                  </span>
                </div>

                <p className="text-gray-300 text-sm leading-relaxed font-mono">
                  Intermediate hops identified between vendor wallet{' '}
                  <span className="text-cyber-red font-bold">{flowNodes[0].label}</span> and exchange deposit{' '}
                  <span className="text-cyber-green font-bold">{flowNodes[6].label}</span>. Equal split of{' '}
                  <span className="text-cyber-yellow font-bold">2.5000 BTC</span> into 3 parallel sub-chains before recombining.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 pt-4 border-t border-slate-800 font-mono text-xs">
                <div className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-gray-400 text-[10px] uppercase">Hop Count</span>
                  <p className="text-white font-bold text-sm">4 Hops</p>
                </div>
                <div className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-gray-400 text-[10px] uppercase">Mixer Protocol</span>
                  <p className="text-cyber-yellow font-bold text-sm">Wasabi 2.0</p>
                </div>
                <div className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-gray-400 text-[10px] uppercase">Sub-Chains</span>
                  <p className="text-cyan-400 font-bold text-sm">3 Equal Splits</p>
                </div>
                <div className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-gray-400 text-[10px] uppercase">Target Exit</span>
                  <p className="text-cyber-green font-bold text-sm">Binance KYC</p>
                </div>
              </div>
            </div>

            {/* Vibrant Risk Heat Meter */}
            <div className="cyber-glass p-5 rounded-xl flex flex-col items-center justify-between relative border-2 border-amber-500/40 shadow-[0_0_25px_rgba(251,191,36,0.2)]">
              <div className="flex items-center justify-between w-full border-b border-slate-800 pb-2">
                <div className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-cyber-yellow animate-pulse" />
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                    Vibrant Risk Heat Meter (BTC)
                  </h3>
                </div>
                <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/40 text-[10px] font-mono font-bold">
                  LIVE THERMAL GAUGING
                </span>
              </div>

              {/* Circular Gauge & Heat Bar */}
              <div className="relative w-36 h-36 flex items-center justify-center my-3">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r={radius} stroke="#1e293b" strokeWidth="10" fill="transparent" />
                  <motion.circle
                    cx="60"
                    cy="60"
                    r={radius}
                    stroke="url(#btcHeatGrad)"
                    strokeWidth="10"
                    strokeDasharray={circumference}
                    animate={{ strokeDashoffset }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    strokeLinecap="round"
                    fill="transparent"
                  />
                  <defs>
                    <linearGradient id="btcHeatGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00ff41" />
                      <stop offset="40%" stopColor="#fbbf24" />
                      <stop offset="75%" stopColor="#f97316" />
                      <stop offset="100%" stopColor="#ff0040" />
                    </linearGradient>
                  </defs>
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-3xl font-black font-mono text-amber-400 glow-text-cyan">
                    {score}%
                  </span>
                  <span className="text-[9px] text-gray-300 font-mono uppercase tracking-tighter font-bold">
                    Risk Heat Score
                  </span>
                </div>
              </div>

              {/* Thermal Heat Spectrum Bar */}
              <div className="w-full space-y-2 font-mono text-xs">
                <div className="flex justify-between items-center text-[10px] text-gray-400 uppercase font-bold">
                  <span>Low Risk</span>
                  <span>Medium</span>
                  <span className="text-amber-400">High</span>
                  <span className="text-red-500">Critical</span>
                </div>
                <div className="h-3 w-full rounded-full bg-gradient-to-r from-[#00ff41] via-[#fbbf24] via-[#f97316] to-[#ff0040] relative p-0.5 shadow-inner">
                  <div
                    className="w-3 h-3 rounded-full bg-white border-2 border-slate-950 shadow-[0_0_10px_#ffffff] transition-all duration-500 transform -translate-y-0.5"
                    style={{ marginLeft: `calc(${score}% - 6px)` }}
                  />
                </div>
                <div className="flex justify-between text-[11px] pt-1">
                  <span className="text-gray-400">Node: <strong className="text-white">{selectedNode.label}</strong></span>
                  <span className={`font-bold ${selectedNode.risk === 'Critical' ? 'text-cyber-red' : 'text-cyber-green'}`}>
                    {selectedNode.risk.toUpperCase()} RISK
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* SVG Animated Money Flow Canvas (Gold Stream for BTC) */}
          <div className="cyber-glass p-5 rounded-xl space-y-4 border-2 border-amber-500/30">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2 font-mono">
                  <TrendingUp className="w-5 h-5 text-amber-400 animate-pulse" />
                  Gold Animated Money Streams — Bitcoin (BTC) Flow Matrix
                </h2>
                <p className="text-xs text-gray-400 font-mono mt-0.5">
                  Multi-hop transaction paths with animated gold money particle streams
                </p>
              </div>

              <button
                onClick={() => setSelectedNodeId('source')}
                className="text-xs font-mono text-amber-400 hover:underline flex items-center gap-1 font-bold"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Reset View
              </button>
            </div>

            <div className="overflow-x-auto bg-slate-950/90 rounded-xl border border-amber-500/30 p-4 shadow-inner">
              <svg viewBox="0 0 1140 330" className="w-full min-w-[1000px] select-none">
                <defs>
                  <linearGradient id="goldMoneyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#ffb700" />
                    <stop offset="50%" stopColor="#ffe600" />
                    <stop offset="100%" stopColor="#fbbf24" />
                  </linearGradient>
                  <filter id="goldStreamGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="2" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* SVG Connections & Multi-Colored Gold Animated Money Stream */}
                <path d="M 210 157 L 270 157" stroke="url(#goldMoneyGrad)" strokeWidth="4" className="animate-money-stream-fast" filter="url(#goldStreamGlow)" />
                <path d="M 440 157 C 470 157, 470 67, 500 67" fill="none" stroke="url(#goldMoneyGrad)" strokeWidth="3" className="animate-money-stream" filter="url(#goldStreamGlow)" />
                <path d="M 440 157 L 500 167" fill="none" stroke="url(#goldMoneyGrad)" strokeWidth="3" className="animate-money-stream" filter="url(#goldStreamGlow)" />
                <path d="M 440 157 C 470 157, 470 267, 500 267" fill="none" stroke="url(#goldMoneyGrad)" strokeWidth="3" className="animate-money-stream" filter="url(#goldStreamGlow)" />
                <path d="M 660 67 C 685 67, 685 157, 710 157" fill="none" stroke="url(#goldMoneyGrad)" strokeWidth="3" className="animate-money-stream" filter="url(#goldStreamGlow)" />
                <path d="M 660 167 L 710 157" fill="none" stroke="url(#goldMoneyGrad)" strokeWidth="3" className="animate-money-stream" filter="url(#goldStreamGlow)" />
                <path d="M 660 267 C 685 267, 685 157, 710 157" fill="none" stroke="url(#goldMoneyGrad)" strokeWidth="3" className="animate-money-stream" filter="url(#goldStreamGlow)" />
                <path d="M 880 157 L 930 157" stroke="url(#goldMoneyGrad)" strokeWidth="4" className="animate-money-stream-fast" filter="url(#goldStreamGlow)" />

                {/* Animated Gold Money Particles */}
                <circle r="4" fill="#ffe600" filter="url(#goldStreamGlow)">
                  <animateMotion path="M 210 157 L 270 157" dur="1.5s" repeatCount="indefinite" />
                </circle>
                <circle r="3.5" fill="#ffb700" filter="url(#goldStreamGlow)">
                  <animateMotion path="M 440 157 C 470 157, 470 67, 500 67" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle r="3.5" fill="#ffe600" filter="url(#goldStreamGlow)">
                  <animateMotion path="M 440 157 L 500 167" dur="1.8s" repeatCount="indefinite" />
                </circle>
                <circle r="3.5" fill="#ffb700" filter="url(#goldStreamGlow)">
                  <animateMotion path="M 440 157 C 470 157, 470 267, 500 267" dur="2.2s" repeatCount="indefinite" />
                </circle>
                <circle r="4" fill="#ffe600" filter="url(#goldStreamGlow)">
                  <animateMotion path="M 880 157 L 930 157" dur="1.5s" repeatCount="indefinite" />
                </circle>

                {/* Render Nodes */}
                {flowNodes.map((node) => (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    onClick={() => setSelectedNodeId(node.id)}
                    className="cursor-pointer"
                  >
                    <rect
                      width={node.width}
                      height={node.height}
                      rx="10"
                      fill="#0d131f"
                      stroke={selectedNodeId === node.id ? '#00ff41' : node.color}
                      strokeWidth={selectedNodeId === node.id ? '3' : '1.5'}
                    />
                    <text x="12" y="24" fill={node.color} fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">
                      {node.badge}
                    </text>
                    <text x="12" y="44" fill="#ffffff" fontSize="13" fontWeight="bold" fontFamily="JetBrains Mono">
                      {node.label}
                    </text>
                    <text x="12" y="62" fill="#9ca3af" fontSize="10" fontFamily="JetBrains Mono">
                      {node.sublabel}
                    </text>
                    <text x="12" y="80" fill={node.color} fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">
                      {node.amount}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </>
      )}

      {/* MONERO (XMR) STEALTH ADDRESS ANALYSIS TAB */}
      {activeChain === 'xmr' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 cyber-glass p-6 rounded-xl border-l-4 border-l-purple-500 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-purple-500/10 rounded-xl border border-purple-500/30 text-purple-400">
                    <Lock className="w-6 h-6 animate-pulse" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white font-mono">
                      Monero (XMR) Stealth Address & RingCT De-Anonymization
                    </h2>
                    <p className="text-xs text-gray-400 font-mono">
                      Ring Confidential Transactions, Key Image Heuristics & Decoy Output Disambiguation
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-purple-500/20 text-purple-400 text-xs font-mono font-bold rounded-lg border border-purple-500/40">
                  UNTRACEABILITY: {moneroStealthData.untraceabilityScore}%
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs pt-2">
                <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-gray-400">Primary Stealth Address</span>
                  <p className="text-white font-bold text-sm truncate">{moneroStealthData.primaryStealthAddress}</p>
                </div>
                <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-gray-400">Ring Size Anonymity Set</span>
                  <p className="text-purple-400 font-bold text-sm">{moneroStealthData.ringSize} Decoy Outputs / TX</p>
                </div>
                <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-gray-400">Proof Protocol</span>
                  <p className="text-cyber-green font-bold text-sm">{moneroStealthData.ringCTType}</p>
                </div>
              </div>
            </div>

            {/* Vibrant Risk Heat Meter (XMR Stealth) */}
            <div className="cyber-glass p-5 rounded-xl flex flex-col items-center justify-between relative border-2 border-purple-500/40 shadow-[0_0_25px_rgba(176,0,255,0.25)]">
              <div className="flex items-center justify-between w-full border-b border-slate-800 pb-2 font-mono">
                <div className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-purple-400 animate-pulse" />
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                    Risk Heat Meter (XMR)
                  </h3>
                </div>
                <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-400 border border-purple-500/40 text-[10px] font-bold">
                  HEURISTIC SPEND MATCH
                </span>
              </div>

              <div className="relative w-32 h-32 flex items-center justify-center my-2">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r={radius} stroke="#1e293b" strokeWidth="10" fill="transparent" />
                  <circle
                    cx="60"
                    cy="60"
                    r={radius}
                    stroke="url(#xmrHeatGrad)"
                    strokeWidth="10"
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference - (88 / 100) * circumference}
                    strokeLinecap="round"
                    fill="transparent"
                  />
                  <defs>
                    <linearGradient id="xmrHeatGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00ff41" />
                      <stop offset="50%" stopColor="#b000ff" />
                      <stop offset="100%" stopColor="#ff0040" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center font-mono">
                  <span className="text-2xl font-black text-purple-400">88%</span>
                  <span className="text-[9px] text-gray-400 uppercase font-bold">Stealth Unmix</span>
                </div>
              </div>

              <div className="w-full space-y-2 font-mono text-xs">
                <div className="h-2.5 w-full rounded-full bg-gradient-to-r from-[#00ff41] via-[#b000ff] to-[#ff0040] relative p-0.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-white border-2 border-slate-950 shadow-[0_0_10px_#b000ff] translate-x-24 -translate-y-0.5" />
                </div>
                <div className="flex justify-between text-[11px]">
                  <span className="text-gray-400">Target Key Image: <strong className="text-purple-400">0x9fa12b...</strong></span>
                  <span className="text-purple-400 font-bold">PROBABLE SPEND</span>
                </div>
              </div>
            </div>
          </div>

          {/* Multi-Colored SVG Animated Money Streams (Purple Stream for Monero XMR) */}
          <div className="cyber-glass p-5 rounded-xl space-y-4 border-2 border-purple-500/40 shadow-[0_0_25px_rgba(176,0,255,0.2)]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Lock className="w-5 h-5 text-purple-400 animate-pulse" />
                  Purple Animated Money Streams — Monero Stealth & RingCT Flow
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">
                  Stealth Address input &bull; 16 RingCT Decoy Ring &bull; Key Image Hash spends
                </p>
              </div>
              <span className="px-3 py-1 bg-purple-500/20 text-purple-400 border border-purple-500/40 text-xs rounded-lg font-bold">
                PURPLE STEALTH STREAMS ACTIVE
              </span>
            </div>

            <div className="overflow-x-auto bg-slate-950/90 rounded-xl border border-purple-500/30 p-4 shadow-inner">
              <svg viewBox="0 0 1000 240" className="w-full min-w-[900px] select-none">
                <defs>
                  <linearGradient id="purpleMoneyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#b000ff" />
                    <stop offset="50%" stopColor="#d8b4fe" />
                    <stop offset="100%" stopColor="#a855f7" />
                  </linearGradient>
                  <filter id="purpleStreamGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="2.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Animated Purple Streams */}
                <path d="M 210 120 L 320 120" stroke="url(#purpleMoneyGrad)" strokeWidth="4" className="animate-money-stream-fast" filter="url(#purpleStreamGlow)" />
                <path d="M 520 120 L 630 120" stroke="url(#purpleMoneyGrad)" strokeWidth="4" className="animate-money-stream" filter="url(#purpleStreamGlow)" />
                <path d="M 810 120 L 900 120" stroke="url(#purpleMoneyGrad)" strokeWidth="4" className="animate-money-stream-fast" filter="url(#purpleStreamGlow)" />

                {/* Animated Purple Money Particles */}
                <circle r="4" fill="#d8b4fe" filter="url(#purpleStreamGlow)">
                  <animateMotion path="M 210 120 L 320 120" dur="1.4s" repeatCount="indefinite" />
                </circle>
                <circle r="4" fill="#b000ff" filter="url(#purpleStreamGlow)">
                  <animateMotion path="M 520 120 L 630 120" dur="1.8s" repeatCount="indefinite" />
                </circle>

                {/* Nodes */}
                <g transform="translate(30, 75)">
                  <rect width="180" height="90" rx="10" fill="#0d131f" stroke="#b000ff" strokeWidth="2" />
                  <text x="12" y="25" fill="#d8b4fe" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">Stealth Address Origin</text>
                  <text x="12" y="48" fill="#ffffff" fontSize="12" fontWeight="bold" fontFamily="JetBrains Mono">888tNk...K7X</text>
                  <text x="12" y="70" fill="#a855f7" fontSize="11" fontFamily="JetBrains Mono">1-Time One-Time Keys</text>
                </g>

                <g transform="translate(320, 75)">
                  <rect width="200" height="90" rx="10" fill="#0d131f" stroke="#a855f7" strokeWidth="2" />
                  <text x="12" y="25" fill="#a855f7" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">RingCT Decoy Pool</text>
                  <text x="12" y="48" fill="#ffffff" fontSize="12" fontWeight="bold" fontFamily="JetBrains Mono">16 Decoys / TX</text>
                  <text x="12" y="70" fill="#d8b4fe" fontSize="11" fontFamily="JetBrains Mono">Bulletproofs+ MLSAG</text>
                </g>

                <g transform="translate(630, 75)">
                  <rect width="180" height="90" rx="10" fill="#0d131f" stroke="#b000ff" strokeWidth="2" />
                  <text x="12" y="25" fill="#d8b4fe" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">Key Image Verifier</text>
                  <text x="12" y="48" fill="#ffffff" fontSize="12" fontWeight="bold" fontFamily="JetBrains Mono">0x9fa12b...44e1</text>
                  <text x="12" y="70" fill="#00ff41" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">Probable Real Spend</text>
                </g>
              </svg>
            </div>
          </div>

          {/* Key Images Analysis Table */}
          <div className="cyber-glass p-5 rounded-xl space-y-4 border border-purple-500/30">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
              <Cpu className="w-4 h-4 text-purple-400" />
              Captured Key Image Hashes & Spend Heuristics
            </h3>
            <div className="overflow-x-auto rounded-xl border border-slate-800">
              <table className="w-full text-left font-mono text-xs">
                <thead>
                  <tr className="bg-slate-900 text-gray-400 border-b border-slate-800">
                    <th className="p-3">Key Image Hash</th>
                    <th className="p-3">Transaction Hash</th>
                    <th className="p-3">Decoy Set</th>
                    <th className="p-3">Spend Confidence</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 bg-slate-950/70">
                  {moneroStealthData.keyImages.map((ki, idx) => (
                    <tr key={idx} className="hover:bg-slate-900/50">
                      <td className="p-3 text-purple-400 font-bold">{ki.keyImage}</td>
                      <td className="p-3 text-gray-300">{ki.txHash}</td>
                      <td className="p-3 text-gray-400">{ki.decoyOutputs} outputs</td>
                      <td className="p-3 text-cyber-green font-bold">{ki.matchConfidence}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ETHEREUM (ETH) SMART CONTRACT FLOW TAB */}
      {activeChain === 'eth' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 cyber-glass p-6 rounded-xl border-l-4 border-l-cyber-cyan space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-cyber-cyan/10 rounded-xl border border-cyber-cyan/30 text-cyber-cyan">
                    <Coins className="w-6 h-6 animate-pulse" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white font-mono">
                      Ethereum Smart Contract Money Flow & Tornado Cash Trace
                    </h2>
                    <p className="text-xs text-gray-400 font-mono">
                      ERC-20 Token Transfers, DEX Liquidity Pools & ZK-Mixer Contract Bytecode Verification
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-cyber-cyan/20 text-cyber-cyan text-xs font-mono font-bold rounded-lg border border-cyber-cyan/40">
                  TORNADO CASH MIXER DETECTED
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs pt-2">
                <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-gray-400">Target Contract Address</span>
                  <p className="text-cyber-cyan font-bold text-sm truncate">{ethContractData.contractAddress}</p>
                </div>
                <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-gray-400">Identified Protocol</span>
                  <p className="text-white font-bold text-sm">{ethContractData.protocol}</p>
                </div>
                <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-gray-400">Asset Type</span>
                  <p className="text-cyber-green font-bold text-sm">{ethContractData.tokenType}</p>
                </div>
              </div>
            </div>

            {/* Vibrant Risk Heat Meter (ETH Smart Contract) */}
            <div className="cyber-glass p-5 rounded-xl flex flex-col items-center justify-between relative border-2 border-cyan-400/40 shadow-[0_0_25px_rgba(0,212,255,0.25)]">
              <div className="flex items-center justify-between w-full border-b border-slate-800 pb-2 font-mono">
                <div className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-cyber-cyan animate-pulse" />
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                    Risk Heat Meter (ETH)
                  </h3>
                </div>
                <span className="px-2 py-0.5 rounded bg-cyan-400/20 text-cyan-300 border border-cyan-400/40 text-[10px] font-bold">
                  ZK-MIXER NULLIFIER
                </span>
              </div>

              <div className="relative w-32 h-32 flex items-center justify-center my-2">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r={radius} stroke="#1e293b" strokeWidth="10" fill="transparent" />
                  <circle
                    cx="60"
                    cy="60"
                    r={radius}
                    stroke="url(#ethHeatGrad)"
                    strokeWidth="10"
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference - (94 / 100) * circumference}
                    strokeLinecap="round"
                    fill="transparent"
                  />
                  <defs>
                    <linearGradient id="ethHeatGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00ff41" />
                      <stop offset="50%" stopColor="#00d4ff" />
                      <stop offset="100%" stopColor="#ff0040" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center font-mono">
                  <span className="text-2xl font-black text-cyber-cyan">94%</span>
                  <span className="text-[9px] text-gray-400 uppercase font-bold">ZK Risk Heat</span>
                </div>
              </div>

              <div className="w-full space-y-2 font-mono text-xs">
                <div className="h-2.5 w-full rounded-full bg-gradient-to-r from-[#00ff41] via-[#00d4ff] to-[#ff0040] relative p-0.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-white border-2 border-slate-950 shadow-[0_0_10px_#00d4ff] translate-x-28 -translate-y-0.5" />
                </div>
                <div className="flex justify-between text-[11px]">
                  <span className="text-gray-400">Contract: <strong className="text-cyber-cyan">0xd90e...</strong></span>
                  <span className="text-red-500 font-bold">CRITICAL EXPOSURE</span>
                </div>
              </div>
            </div>
          </div>

          {/* Multi-Colored SVG Animated Money Streams (Cyan Stream for Ethereum ETH) */}
          <div className="cyber-glass p-5 rounded-xl space-y-4 border-2 border-cyan-400/40 shadow-[0_0_25px_rgba(0,212,255,0.2)]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Coins className="w-5 h-5 text-cyber-cyan animate-pulse" />
                  Cyan Animated Money Streams — Ethereum Smart Contract Flow
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">
                  Deposit (ZK Commitment) &bull; Tornado 100 ETH Vault &bull; Uniswap V3 DEX Swap &bull; Binance Exit
                </p>
              </div>
              <span className="px-3 py-1 bg-cyber-cyan/20 text-cyber-cyan border border-cyber-cyan/40 text-xs rounded-lg font-bold">
                CYAN ETH STREAMS ACTIVE
              </span>
            </div>

            <div className="overflow-x-auto bg-slate-950/90 rounded-xl border border-cyan-400/30 p-4 shadow-inner">
              <svg viewBox="0 0 1000 240" className="w-full min-w-[900px] select-none">
                <defs>
                  <linearGradient id="cyanMoneyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#00d4ff" />
                    <stop offset="50%" stopColor="#7dd3fc" />
                    <stop offset="100%" stopColor="#38bdf8" />
                  </linearGradient>
                  <filter id="cyanStreamGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="2.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Animated Cyan Streams */}
                <path d="M 210 120 L 320 120" stroke="url(#cyanMoneyGrad)" strokeWidth="4" className="animate-money-stream-fast" filter="url(#cyanStreamGlow)" />
                <path d="M 520 120 L 630 120" stroke="url(#cyanMoneyGrad)" strokeWidth="4" className="animate-money-stream" filter="url(#cyanStreamGlow)" />
                <path d="M 810 120 L 900 120" stroke="url(#cyanMoneyGrad)" strokeWidth="4" className="animate-money-stream-fast" filter="url(#cyanStreamGlow)" />

                {/* Animated Cyan Money Particles */}
                <circle r="4" fill="#7dd3fc" filter="url(#cyanStreamGlow)">
                  <animateMotion path="M 210 120 L 320 120" dur="1.3s" repeatCount="indefinite" />
                </circle>
                <circle r="4" fill="#00d4ff" filter="url(#cyanStreamGlow)">
                  <animateMotion path="M 520 120 L 630 120" dur="1.7s" repeatCount="indefinite" />
                </circle>

                {/* Nodes */}
                <g transform="translate(30, 75)">
                  <rect width="180" height="90" rx="10" fill="#0d131f" stroke="#ff0040" strokeWidth="2" />
                  <text x="12" y="25" fill="#ff0040" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">Dark Web Vendor</text>
                  <text x="12" y="48" fill="#ffffff" fontSize="12" fontWeight="bold" fontFamily="JetBrains Mono">0xPhantom...Vendor</text>
                  <text x="12" y="70" fill="#fbbf24" fontSize="11" fontFamily="JetBrains Mono">100.0 ETH Deposit</text>
                </g>

                <g transform="translate(320, 75)">
                  <rect width="200" height="90" rx="10" fill="#0d131f" stroke="#00d4ff" strokeWidth="2" />
                  <text x="12" y="25" fill="#00d4ff" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">Tornado 100 ETH Vault</text>
                  <text x="12" y="48" fill="#ffffff" fontSize="12" fontWeight="bold" fontFamily="JetBrains Mono">ZK Nullifier Hash</text>
                  <text x="12" y="70" fill="#00ff41" fontSize="11" fontFamily="JetBrains Mono">99.75 ETH Withdrawal</text>
                </g>

                <g transform="translate(630, 75)">
                  <rect width="180" height="90" rx="10" fill="#0d131f" stroke="#00ff41" strokeWidth="2" />
                  <text x="12" y="25" fill="#00ff41" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">Binance Deposit Exit</text>
                  <text x="12" y="48" fill="#ffffff" fontSize="12" fontWeight="bold" fontFamily="JetBrains Mono">0xBinance...Exit</text>
                  <text x="12" y="70" fill="#00ff41" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">342,150 USDT Swap</text>
                </g>
              </svg>
            </div>
          </div>

          {/* Smart Contract Transactions Table */}
          <div className="cyber-glass p-5 rounded-xl space-y-4 border border-cyan-400/30">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
              <Zap className="w-4 h-4 text-cyber-cyan" />
              Smart Contract Action Log & Nullifier Hash Matches
            </h3>
            <div className="overflow-x-auto rounded-xl border border-slate-800">
              <table className="w-full text-left font-mono text-xs">
                <thead>
                  <tr className="bg-slate-900 text-gray-400 border-b border-slate-800">
                    <th className="p-3">TX Hash</th>
                    <th className="p-3">Sender (From)</th>
                    <th className="p-3">Recipient (To)</th>
                    <th className="p-3">Amount</th>
                    <th className="p-3">Action Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 bg-slate-950/70">
                  {ethContractData.txs.map((tx, idx) => (
                    <tr key={idx} className="hover:bg-slate-900/50">
                      <td className="p-3 text-cyber-cyan font-bold">{tx.hash}</td>
                      <td className="p-3 text-gray-300">{tx.from}</td>
                      <td className="p-3 text-gray-300">{tx.to}</td>
                      <td className="p-3 text-cyber-green font-bold">{tx.amount}</td>
                      <td className="p-3 text-cyber-yellow">{tx.action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* EXCHANGE KYC SUBPOENA NOTICE MODAL (NEW FEATURE) */}
      <AnimatePresence>
        {showSubpoenaModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="cyber-glass w-full max-w-3xl rounded-2xl border border-emerald-500/40 p-6 space-y-5 shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-cyber-green/10 rounded-xl border border-cyber-green/30 text-cyber-green">
                    <Building className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white font-mono uppercase tracking-wider">
                      📜 Exchange KYC Legal Subpoena Notice
                    </h2>
                    <p className="text-xs text-gray-400 font-mono">
                      Official Law Enforcement Request for Exchange Deposit Account Identity & Records
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setShowSubpoenaModal(false)}
                  className="p-1 text-gray-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Formatted Subpoena Text Box */}
              <div className="w-full h-80 bg-slate-950/90 border border-slate-800 rounded-xl p-4 font-mono text-xs text-emerald-400 leading-relaxed overflow-y-auto whitespace-pre-wrap select-text shadow-inner">
                {subpoenaText}
              </div>

              {/* Action Footer */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-800 font-mono text-xs">
                <span className="text-gray-400">
                  Target Deposit: <strong className="text-white">{selectedNode.fullAddress}</strong>
                </span>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(subpoenaText)
                      setSubpoenaCopied(true)
                      setTimeout(() => setSubpoenaCopied(false), 2000)
                    }}
                    className="cyber-btn cyber-btn-green px-4 py-2 text-xs font-bold flex items-center gap-2"
                  >
                    {subpoenaCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {subpoenaCopied ? 'Subpoena Text Copied!' : 'Copy Official Subpoena Text'}
                  </button>

                  <button
                    onClick={() => setShowSubpoenaModal(false)}
                    className="px-4 py-2 rounded-lg bg-slate-800 text-gray-300 hover:text-white hover:bg-slate-700 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
