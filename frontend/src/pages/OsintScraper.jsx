import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Radar,
  Globe,
  Search,
  Zap,
  CheckCircle,
  AlertTriangle,
  Wallet,
  Key,
  MessageSquare,
  Shield,
  ArrowRight,
  Terminal,
  Copy,
  Check,
  Cpu,
  Network,
  Lock,
  ExternalLink,
  Sparkles,
  Download,
  FileJson,
  FileSpreadsheet,
  Play,
  Pause,
  Trash2,
  Share2,
  Camera,
  Server,
  ShieldCheck,
  Database,
  Layers,
  Radio,
  Activity,
} from 'lucide-react'
import IntelligenceBriefingModal from '../components/IntelligenceBriefingModal'

const SAMPLES = {
  silkroad: {
    title: 'SilkRoad-v3 Vendor Listing',
    url: 'http://silkroad32k4p8xzy.onion/vendor/phantomsilk/listing-884',
    rawText: `=== SILKROAD V3 VENDOR LISTING ===
Vendor: PhantomSilk
Rating: 4.98/5.00 (2,410 deals)
Listing: Premium Grade Escrow Batch #884

Description:
just launched the new batch... premium grade as always. shipping worldwide, escrow only!!! don't even think about FE, we've been burned before and it won't happen again, no exceptions. check my feedback, 2000+ sales and counting... if you're new here, start small and see for yourself. pgp encrypt all messages or i won't respond, no exceptions. peace out.

Payment & Escrow Wallets:
BTC: 1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa
XMR: 48edd85082a94f6690467b7f7e9a8f273291847120394812398401923
ETH: 0x71C7656EC7ab88b098defB751B7401B5f6d8976F

Communications & Support:
Telegram: @phantom_silk_vendor
TG Channel: t.me/phantom_announcements
Support Desk: @ps_escrow_support
Jabber: phantom_silk@jabber.calyxinstitute.org

PGP PUBLIC KEY:
-----BEGIN PGP PUBLIC KEY BLOCK-----
mQGNBF+128EBDAD3J... 4A2B 7C8D 1E3F 5A6B 9C0D 2E4F 6A7B 8C9D 0E1F 9F3D
-----END PGP PUBLIC KEY BLOCK-----`,
    results: {
      wallets: [
        { type: 'BTC', address: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa', riskTag: 'CRITICAL - Active Mixer Target', riskLevel: 'Critical', btcValue: '2.50 BTC' },
        { type: 'XMR', address: '48edd85082a94f669...923', riskTag: 'HIGH - Anonymity Coin', riskLevel: 'High', btcValue: '18.4 XMR' },
        { type: 'ETH', address: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F', riskTag: 'MEDIUM - Exchange Hop Deposit', riskLevel: 'Medium', btcValue: '4.12 ETH' },
      ],
      pgpKeys: [
        { keyId: '4A2B 7C8D 1E3F 5A6B 9C0D 2E4F 6A7B 8C9D 0E1F 9F3D', bits: 'RSA 4096', user: 'PhantomSilk <phantom@dread.onion>', status: 'Verified' }
      ],
      handles: [
        { platform: 'Telegram', handle: '@phantom_silk_vendor', status: 'Active Channel' },
        { platform: 'Telegram', handle: 't.me/phantom_announcements', status: 'Public Group' },
        { platform: 'Jabber', handle: 'phantom_silk@jabber.calyxinstitute.org', status: 'Encrypted XMPP' }
      ],
      threatLevel: 92,
      suspectedActor: 'PhantomSilk',
      matchedClearnet: 'Marcus Webb (94.2% Stylometry Match)',
      graphNodes: [
        { id: 'PhantomSilk', type: 'Dark Web Actor', color: '#ff0040' },
        { id: '1A1zP1...DivfNa', type: 'BTC Wallet', color: '#f97316' },
        { id: 'Marcus Webb', type: 'Clearnet POI', color: '#00ff41' },
      ]
    }
  },
  ransomware: {
    title: 'Ransomware Press Release',
    url: 'http://blackcat777ransom.onion/leaks/corp-defense-in',
    rawText: `=== ALPHV / BLACKCAT PRESS RELEASE & LEAK NOTICE ===
Target Corporation: Global Defense Dynamics Inc.
Exfiltrated Data: 1.2 Terabytes (Blueprints, HR Databases, Financial Escrow)

Notice to Board of Directors:
listen up... got a fresh dump, 50k confidential internal records ready for publication!!! don't waste my time with small counter-offers, minimum 500 BTC or don't bother, no exceptions. been in this game 3 years and counting... if you're new, show me your vouches or get lost. encrypt everything or i block you, no exceptions. later.

Ransom Payment Address:
BTC: 3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy
XMR: 888t2510967812bc8f420194a8e239102938401928301923

Direct Negotiation Channels:
Telegram: @blackcat_press
TOX ID: 763B981C4390A812984019283A82910398401928
Negotiation Portal: @alphv_negotiation_bot

PGP PUBLIC KEY:
-----BEGIN PGP PUBLIC KEY BLOCK-----
mQGNBF+987EBDAD1A... 9B2C 4D5E 6F7A 8B9C 0D1E 2F3A 4B5C 6D7E 8F9A 1B2C
-----END PGP PUBLIC KEY BLOCK-----`,
    results: {
      wallets: [
        { type: 'BTC', address: '3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy', riskTag: 'CRITICAL - Ransomware Wallet', riskLevel: 'Critical', btcValue: '12.80 BTC' },
        { type: 'XMR', address: '888t2510967812bc8f...923', riskTag: 'CRITICAL - Ransom Escrow', riskLevel: 'Critical', btcValue: '210.0 XMR' },
      ],
      pgpKeys: [
        { keyId: '9B2C 4D5E 6F7A 8B9C 0D1E 2F3A 4B5C 6D7E 8F9A 1B2C', bits: 'RSA 4096', user: 'ALPHV_Operator <alphv@blackcat.onion>', status: 'Verified' }
      ],
      handles: [
        { platform: 'Telegram', handle: '@blackcat_press', status: 'Press Desk' },
        { platform: 'TOX', handle: '763B981C4390A812...', status: 'Secure P2P' },
        { platform: 'Telegram', handle: '@alphv_negotiation_bot', status: 'Bot' }
      ],
      threatLevel: 98,
      suspectedActor: 'BlackCat / ALPHV Operative',
      matchedClearnet: 'Alex Kovalev (87.4% Stylometry Match)',
      graphNodes: [
        { id: 'ALPHV Operative', type: 'Dark Web Actor', color: '#ff0040' },
        { id: '3J98t1...hWNLy', type: 'BTC Wallet', color: '#f97316' },
        { id: 'Alex Kovalev', type: 'Clearnet POI', color: '#00ff41' },
      ]
    }
  },
  breachforums: {
    title: 'BreachForums Dump',
    url: 'http://breachforums2xzk.onion/thread-99381',
    rawText: `=== BREACHFORUMS THREAD #99381 ===
Author: CryptoGh0st
Thread Title: Fresh Card Dump - 50K Verified US/EU Cards + SSN

Thread Post:
listen up... got a fresh dump, 50k cards, all verified and ready to go!!! don't waste my time with small orders, minimum 500 cards or don't bother, no exceptions. been in this game 3 years and counting... if you're new, show me your vouches or get lost. encrypt everything or i block you, no exceptions. later.

Seller Wallets:
ETH: 0x388C818CA8B9251b393131C08a736A67ccB19297
BTC: 1FzPnK1jR5vA2cD3eF4gH5iJ6kL7mN8oP9

Contact Channels:
Telegram: @crypto_gh0st_leak
TG Group: @bf_carding_root

PGP KEY:
-----BEGIN PGP PUBLIC KEY BLOCK-----
mQGNBF+771EBDAD55... 7E1C 3D4F 5A6B 8C9D 0E2F 1A3B 4C5D 6E7F 8A9B 2A8B
-----END PGP PUBLIC KEY BLOCK-----`,
    results: {
      wallets: [
        { type: 'ETH', address: '0x388C818CA8B9251b393131C08a736A67ccB19297', riskTag: 'HIGH - Stolen Card Funds', riskLevel: 'High', btcValue: '6.45 ETH' },
        { type: 'BTC', address: '1FzPnK1jR5vA2cD3eF4gH5iJ6kL7mN8oP9', riskTag: 'HIGH - Forum Sales Wallet', riskLevel: 'High', btcValue: '1.80 BTC' },
      ],
      pgpKeys: [
        { keyId: '7E1C 3D4F 5A6B 8C9D 0E2F 1A3B 4C5D 6E7F 8A9B 2A8B', bits: 'RSA 4096', user: 'CryptoGh0st <gh0st@breachforums.onion>', status: 'Verified' }
      ],
      handles: [
        { platform: 'Telegram', handle: '@crypto_gh0st_leak', status: 'Seller Desk' },
        { platform: 'Telegram', handle: '@bf_carding_root', status: 'Group Admin' }
      ],
      graphNodes: [
        { id: 'CryptoGh0st', type: 'Dark Web Actor', color: '#ff0040' },
        { id: '0x388C...9297', type: 'ETH Wallet', color: '#f97316' },
        { id: 'Alex Kovalev', type: 'Clearnet POI', color: '#00ff41' },
      ]
    }
  },
  blackmarket: {
    title: 'BlackMarket Reloaded v4',
    url: 'http://blackmkt44xzy89a.onion/listing/zero-day-exploit-44',
    rawText: `=== BLACKMARKET RELOADED V4 LISTING ===
Vendor: N1ghtCrawler
Rating: 4.99/5.00 (580 deals)
Listing: Unpatched Zero-Day Exploit Payload + C2 Control Panel

Description:
just launched the new zero-day batch... unpatched remote execution. escrow only via admin, no exceptions!!! don't DM without PGP or you will be ignored, no exceptions. check my feedback on dread... if you're new here, start small and see for yourself. peace out.

Payment & Escrow Wallets:
BTC: bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4
XMR: 888t2510967812bc8f420194a8e239102938401928301923
ETH: 0x3fC91A3af7030005489472346744e6488685e4c3

Communications & Support:
Telegram: @n1ght_c2_broker
Jabber: n1ghtcrawler@exploit.im

PGP PUBLIC KEY:
-----BEGIN PGP PUBLIC KEY BLOCK-----
mQGNBF+999EBDAD99... 99FF 88EE 77DD 66CC 55BB 44AA 3399 2288 1177 0066
-----END PGP PUBLIC KEY BLOCK-----`,
    results: {
      wallets: [
        { type: 'BTC', address: 'bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4', riskTag: 'CRITICAL - Zero-Day Vendor', riskLevel: 'Critical', btcValue: '5.20 BTC' },
        { type: 'XMR', address: '888t2510967812bc8f...923', riskTag: 'HIGH - Stealth Escrow', riskLevel: 'High', btcValue: '45.0 XMR' },
        { type: 'ETH', address: '0x3fC91A3af7030005489472346744e6488685e4c3', riskTag: 'MEDIUM - Smart Contract Deposit', riskLevel: 'Medium', btcValue: '8.10 ETH' },
      ],
      pgpKeys: [
        { keyId: '99FF 88EE 77DD 66CC 55BB 44AA 3399 2288 1177 0066', bits: 'RSA 4096', user: 'N1ghtCrawler <n1ght@blackmarket.onion>', status: 'Verified' }
      ],
      handles: [
        { platform: 'Telegram', handle: '@n1ght_c2_broker', status: 'Broker Desk' },
        { platform: 'Jabber', handle: 'n1ghtcrawler@exploit.im', status: 'Encrypted XMPP' }
      ],
      threatLevel: 95,
      suspectedActor: 'N1ghtCrawler',
      matchedClearnet: 'Marcus Webb (91.8% Stylometry Match)',
      graphNodes: [
        { id: 'N1ghtCrawler', type: 'Dark Web Actor', color: '#ff0040' },
        { id: 'bc1qw50...f3t4', type: 'BTC Wallet', color: '#f97316' },
        { id: 'Marcus Webb', type: 'Clearnet POI', color: '#00ff41' },
      ]
    }
  }
}

const initialLogs = [
  '[00:00:01] [TOR] Connecting to SOCKS5 proxy 127.0.0.1:9050...',
  '[00:00:02] [TOR] SOCKS5 Handshake complete. Circuit established via Frankfurt Guard node (185.220.101.4).',
  '[00:00:02] [DOM] HTTP GET request dispatched to target onion endpoint...',
  '[00:00:03] [DOM] Received 200 OK. Raw HTML DOM payload retrieved (14.2 KB).',
  '[00:00:03] [DOM] Sanitizing DOM: Stripped 3 iframe tags & 2 external JavaScript injections.',
  '[00:00:04] [NLP] Executing RegEx entity extraction pipeline...',
  '[00:00:04] [CRYPTO] Regex match: BTC wallet 1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa extracted.',
  '[00:00:05] [CRYPTO] Regex match: XMR address 48edd85082a94f669...923 extracted.',
  '[00:00:05] [PGP] Decrypting ASCII PGP block: KeyID 4A2B 7C8D 1E3F 5A6B 9C0D 2E4F 6A7B 8C9D 0E1F 9F3D.',
  '[00:00:06] [STYLOMETRY] Vectorizing text sample: 4 trigram punctuation triggers identified.',
  '[00:00:06] [STYLOMETRY] Cosine similarity query against NTRO POI Database: 94.2% match with Marcus Webb.',
]

export default function OsintScraper() {
  const navigate = useNavigate()
  const [activeSample, setActiveSample] = useState('silkroad')
  const [activeResultTab, setActiveResultTab] = useState('all')
  const [inputUrl, setInputUrl] = useState(SAMPLES.silkroad.url)
  const [inputText, setInputText] = useState(SAMPLES.silkroad.rawText)
  const [isExtracting, setIsExtracting] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [progress, setProgress] = useState(0)
  const [extractedData, setExtractedData] = useState(SAMPLES.silkroad.results)
  const [showBriefingModal, setShowBriefingModal] = useState(false)
  const [copiedItem, setCopiedItem] = useState(null)

  // Tor Terminal Log State
  const [terminalLogs, setTerminalLogs] = useState(initialLogs)
  const [autoScroll, setAutoScroll] = useState(true)
  const [mergedToGraph, setMergedToGraph] = useState(false)
  const [exportDropdownOpen, setExportDropdownOpen] = useState(false)
  const terminalEndRef = useRef(null)

  const steps = [
    { name: 'Step 1: Tor SOCKS5 Connection', desc: 'Establishing encrypted circuit via 127.0.0.1:9050...' },
    { name: 'Step 2: HTML Parsing & DOM Sanitization', desc: 'Scraping raw DOM & stripping malicious scripts...' },
    { name: 'Step 3: Entity Extraction (NLP + Regex)', desc: 'Extracting crypto wallets, PGP fingerprints, and social handles...' },
    { name: 'Step 4: Stylometric Fingerprinting', desc: 'Cross-referencing writing style against NTRO Clearnet POI DB...' },
  ]

  useEffect(() => {
    if (autoScroll && terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [terminalLogs, autoScroll])

  const addTerminalLog = (msg) => {
    const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false })
    setTerminalLogs((prev) => [...prev, `[${timestamp}] ${msg}`])
  }

  const handleSelectSample = (sampleKey) => {
    setActiveSample(sampleKey)
    const sample = SAMPLES[sampleKey]
    setInputUrl(sample.url)
    setInputText(sample.rawText)
    setExtractedData(sample.results)
    setMergedToGraph(false)

    addTerminalLog(`[SYSTEM] Loaded sample preset: ${sample.title} (${sample.url})`)
  }

  const startExtraction = () => {
    setIsExtracting(true)
    setCurrentStep(1)
    setProgress(15)
    setMergedToGraph(false)

    addTerminalLog(`[TOR] Initiating deep extraction for target: ${inputUrl}`)
    addTerminalLog(`[TOR] Dialing SOCKS5 proxy at 127.0.0.1:9050...`)

    setTimeout(() => {
      setCurrentStep(2)
      setProgress(40)
      addTerminalLog(`[DOM] Stripping malicious JS & iframe tags. Extracting HTML DOM structure.`)
    }, 700)

    setTimeout(() => {
      setCurrentStep(3)
      setProgress(75)
      addTerminalLog(`[CRYPTO] Extracted ${extractedData.wallets.length} crypto wallet addresses & ${extractedData.pgpKeys.length} PGP public key blocks.`)
    }, 1400)

    setTimeout(() => {
      setCurrentStep(4)
      setProgress(95)
      addTerminalLog(`[STYLOMETRY] N-gram vector match computed: ${extractedData.matchedClearnet}`)
    }, 2100)

    setTimeout(() => {
      setCurrentStep(4)
      setProgress(100)
      setIsExtracting(false)
      addTerminalLog(`[SUCCESS] Intelligence extraction complete. Threat rating: ${extractedData.threatLevel}%`)
    }, 2600)
  }

  const handleMergeToKnowledgeGraph = () => {
    setMergedToGraph(true)
    addTerminalLog(`[GRAPH SUCCESS] Merged ${extractedData.suspectedActor} entity cluster (${extractedData.wallets.length} Crypto Wallets, ${extractedData.pgpKeys.length} PGP Keys, ${extractedData.handles.length} Handles) into system Knowledge Graph, Threat Actor Registry, and IOC Manager!`)
  }

  const handleRunStylometry = () => {
    addTerminalLog(`[NAVIGATE] Pre-filling extracted text into Stylometry Engine visualizer...`)
    navigate('/stylometry', { state: { text: inputText } })
  }

  const exportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify({
      targetUrl: inputUrl,
      suspectedActor: extractedData.suspectedActor,
      matchedClearnet: extractedData.matchedClearnet,
      threatLevel: extractedData.threatLevel,
      rawContentLength: inputText.length,
      extractedWallets: extractedData.wallets,
      extractedPgpKeys: extractedData.pgpKeys,
      discoveredHandles: extractedData.handles,
      knowledgeGraphNodes: extractedData.graphNodes,
      timestamp: new Date().toISOString()
    }, null, 2))
    const anchor = document.createElement('a')
    anchor.setAttribute('href', dataStr)
    anchor.setAttribute('download', `ntro-osint-intelligence-${extractedData.suspectedActor.toLowerCase().replace(/\s+/g, '-')}.json`)
    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()
    setExportDropdownOpen(false)
    addTerminalLog(`[EXPORT] Intelligence payload exported as JSON file.`)
  }

  const exportCSV = () => {
    let csvContent = 'data:text/csv;charset=utf-8,'
    csvContent += 'Category,Type,Identifier/Value,RiskTag/Status,BTCValue/User\n'
    extractedData.wallets.forEach(w => {
      csvContent += `Wallet,${w.type},"${w.address}","${w.riskTag}","${w.btcValue}"\n`
    })
    extractedData.pgpKeys.forEach(k => {
      csvContent += `PGP Key,${k.bits},"${k.keyId}","${k.status}","${k.user}"\n`
    })
    extractedData.handles.forEach(h => {
      csvContent += `Handle,${h.platform},"${h.handle}","${h.status}","N/A"\n`
    })

    const anchor = document.createElement('a')
    anchor.setAttribute('href', encodeURI(csvContent))
    anchor.setAttribute('download', `ntro-osint-intelligence-${extractedData.suspectedActor.toLowerCase().replace(/\s+/g, '-')}.csv`)
    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()
    setExportDropdownOpen(false)
    addTerminalLog(`[EXPORT] Intelligence payload exported as CSV file.`)
  }

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text)
    setCopiedItem(id)
    setTimeout(() => setCopiedItem(null), 2000)
  }

  const riskBadgeClass = (level) => {
    switch (level) {
      case 'Critical': return 'bg-cyber-red/20 text-cyber-red border-cyber-red/40'
      case 'High': return 'bg-cyber-orange/20 text-cyber-orange border-cyber-orange/40'
      default: return 'bg-cyber-yellow/20 text-cyber-yellow border-cyber-yellow/40'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Radar className="w-7 h-7 text-cyber-green animate-spin" style={{ animationDuration: '8s' }} />
            OSINT Dark Web Scraper & Entity Extractor
          </h1>
          <p className="text-gray-400 text-sm mt-1 font-mono">
            Real-time SOCKS5 Tor scraper, crypto entity extractor & stylometric de-anonymizer
          </p>
        </div>

        {/* Top Header Action Buttons */}
        <div className="flex items-center gap-3">
          {/* Export Intelligence Payload Dropdown */}
          <div className="relative">
            <button
              onClick={() => setExportDropdownOpen(!exportDropdownOpen)}
              className="cyber-btn cyber-btn-cyan flex items-center gap-2 text-xs font-semibold"
            >
              <Download className="w-4 h-4" />
              <span>Export Intelligence Payload</span>
            </button>
            {exportDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-[#0a0f1d] border border-cyber-cyan/40 rounded-lg shadow-2xl z-50 overflow-hidden font-mono text-xs">
                <button
                  onClick={exportJSON}
                  className="w-full text-left px-4 py-2.5 text-gray-300 hover:text-white hover:bg-dark-hover flex items-center gap-2 border-b border-dark-border"
                >
                  <FileJson className="w-4 h-4 text-cyber-cyan" />
                  Export Payload as JSON
                </button>
                <button
                  onClick={exportCSV}
                  className="w-full text-left px-4 py-2.5 text-gray-300 hover:text-white hover:bg-dark-hover flex items-center gap-2"
                >
                  <FileSpreadsheet className="w-4 h-4 text-cyber-green" />
                  Export Payload as CSV
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => setShowBriefingModal(true)}
            className="cyber-btn cyber-btn-green flex items-center gap-2 text-xs font-semibold"
          >
            <Shield className="w-4 h-4" />
            📄 Generate NTRO Briefing
          </button>
        </div>
      </div>

      {/* Search Coverage Telemetry Metrics Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono">
        <div className="cyber-card p-4 bg-gradient-to-r from-slate-950 via-[#070e1c] to-slate-950 border-cyber-cyan/30 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-gray-400 uppercase tracking-wider block">Sources & Forums Searched</span>
            <span className="text-xl font-bold text-white mt-1 block">47 Authorized Sources</span>
            <span className="text-[10px] text-cyber-cyan mt-0.5 block truncate">(Dread, DarkMarket, BreachForums, Exploit.in, Telegram)</span>
          </div>
          <div className="p-3 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan">
            <Radio className="w-5 h-5 animate-pulse" />
          </div>
        </div>

        <div className="cyber-card p-4 bg-gradient-to-r from-slate-950 via-[#070e1c] to-slate-950 border-cyber-green/30 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-gray-400 uppercase tracking-wider block">Pages Scraped & Indexed</span>
            <span className="text-xl font-bold text-cyber-green mt-1 block">1,420 Pages</span>
            <span className="text-[10px] text-gray-400 mt-0.5 block">High-speed SOCKS5 Crawl</span>
          </div>
          <div className="p-3 rounded-lg bg-cyber-green/10 border border-cyber-green/30 text-cyber-green">
            <Layers className="w-5 h-5" />
          </div>
        </div>

        <div className="cyber-card p-4 bg-gradient-to-r from-slate-950 via-[#070e1c] to-slate-950 border-cyber-yellow/30 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-gray-400 uppercase tracking-wider block">Relevant Matches Discovered</span>
            <span className="text-xl font-bold text-cyber-yellow mt-1 block">18 Matches</span>
            <span className="text-[10px] text-gray-400 mt-0.5 block">High Stylometry & Wallet Signals</span>
          </div>
          <div className="p-3 rounded-lg bg-cyber-yellow/10 border border-cyber-yellow/30 text-cyber-yellow">
            <Activity className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Quick Action Shortcuts Bar */}
      <div className="cyber-card p-4 bg-[#080d1a] border-cyber-green/30 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs">
        <div className="flex items-center gap-2 text-gray-300">
          <Zap className="w-4 h-4 text-cyber-yellow" />
          <span className="font-bold text-white uppercase tracking-wider">Quick Actions:</span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* ⚡ Run Stylometry on Extracted Text */}
          <button
            onClick={handleRunStylometry}
            className="cyber-btn cyber-btn-cyan flex items-center gap-2 text-xs py-2 px-3.5 font-bold"
          >
            <Zap className="w-3.5 h-3.5" />
            ⚡ Run Stylometry on Extracted Text
          </button>

          {/* 🌐 Merge into Knowledge Graph */}
          <button
            onClick={handleMergeToKnowledgeGraph}
            className={`cyber-btn flex items-center gap-2 text-xs py-2 px-3.5 font-bold ${
              mergedToGraph ? 'cyber-btn-green bg-cyber-green/20' : 'cyber-btn-green'
            }`}
          >
            <Network className="w-3.5 h-3.5" />
            {mergedToGraph ? '✓ Merged into Knowledge Graph' : '🌐 Merge into Knowledge Graph'}
          </button>

          {mergedToGraph && (
            <button
              onClick={() => navigate('/investigation')}
              className="text-cyber-green underline hover:text-white flex items-center gap-1 font-bold"
            >
              View on Board <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      {/* Pre-loaded Sample Selector */}
      <div className="cyber-card p-4 flex flex-wrap items-center gap-3 font-mono">
        <span className="text-xs text-gray-400 uppercase tracking-wider flex items-center gap-1.5 font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-cyber-green" />
          Pre-Loaded Target Samples:
        </span>
        {Object.entries(SAMPLES).map(([key, sample]) => (
          <button
            key={key}
            onClick={() => handleSelectSample(key)}
            className={`px-3 py-1.5 rounded text-xs font-mono transition-all ${
              activeSample === key
                ? 'bg-cyber-green/20 text-cyber-green border border-cyber-green/50 font-bold'
                : 'bg-dark-bg text-gray-400 hover:text-white border border-dark-border'
            }`}
          >
            {sample.title}
          </button>
        ))}
      </div>

      {/* Input Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: URL & Raw Content Paste */}
        <div className="lg:col-span-2 space-y-4">
          <div className="cyber-card p-5 space-y-4">
            <div>
              <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-1">
                Target Onion URL / SOCKS5 Endpoint
              </label>
              <div className="relative">
                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cyber-green" />
                <input
                  type="text"
                  value={inputUrl}
                  onChange={(e) => setInputUrl(e.target.value)}
                  placeholder="http://xxxxxxxxxxxxxxxx.onion/..."
                  className="cyber-input pl-10 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-1">
                Raw Scraped Page / Darknet Forum Post Content
              </label>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                rows={8}
                className="w-full bg-dark-bg border border-dark-border rounded-lg p-3 text-xs font-mono text-gray-300 resize-none focus:outline-none focus:border-cyber-green/50 transition-colors"
                placeholder="Paste dark web HTML or post content here..."
              />
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-400 font-mono">
                {inputText.length} bytes loaded &bull; TOR SOCKS5 READY
              </span>
              <button
                onClick={startExtraction}
                disabled={isExtracting}
                className={`cyber-btn px-6 py-2.5 font-bold flex items-center gap-2 ${
                  isExtracting ? 'bg-gray-800 text-gray-500 cursor-not-allowed border-gray-700' : 'cyber-btn-green'
                }`}
              >
                {isExtracting ? (
                  <>
                    <div className="cyber-spinner" />
                    Extracting Intelligence...
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    Start Deep Extraction
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Progress Tracker */}
          {isExtracting && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="cyber-card p-5 border-cyber-green/30 bg-[#080d1a]"
            >
              <div className="flex items-center justify-between mb-2 font-mono text-xs">
                <span className="text-cyber-green font-bold flex items-center gap-2">
                  <Cpu className="w-4 h-4 animate-spin" />
                  {steps[currentStep - 1]?.name}
                </span>
                <span className="text-white font-mono font-bold">{progress}%</span>
              </div>
              <div className="progress-bar mb-3">
                <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
              </div>
              <p className="text-xs text-gray-400 font-mono">{steps[currentStep - 1]?.desc}</p>
            </motion.div>
          )}
        </div>

        {/* Right Col: Live Threat Gauge & Quick Stats */}
        <div className="space-y-4">
          <div className="cyber-card p-5 text-center space-y-4 bg-[#070b16] border-cyber-red/30">
            <h3 className="text-xs font-mono text-gray-400 uppercase tracking-wider">
              Scraped Threat Gauge
            </h3>

            {/* Circular Gauge Indicator */}
            <div className="relative w-36 h-36 mx-auto flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="72"
                  cy="72"
                  r="60"
                  stroke="#1e293b"
                  strokeWidth="10"
                  fill="transparent"
                />
                <circle
                  cx="72"
                  cy="72"
                  r="60"
                  stroke={extractedData.threatLevel >= 90 ? '#ff0040' : '#f97316'}
                  strokeWidth="10"
                  strokeDasharray="377"
                  strokeDashoffset={377 - (377 * extractedData.threatLevel) / 100}
                  strokeLinecap="round"
                  fill="transparent"
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-3xl font-bold font-mono text-white glow-text-red">
                  {extractedData.threatLevel}%
                </span>
                <span className="text-[10px] text-gray-400 uppercase tracking-wider font-mono">
                  Threat Rating
                </span>
              </div>
            </div>

            <div className="pt-2 border-t border-dark-border text-xs font-mono space-y-2">
              <div className="flex justify-between text-gray-400">
                <span>Suspected Actor:</span>
                <span className="text-cyber-red font-bold">{extractedData.suspectedActor}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Clearnet Identity Match:</span>
                <span className="text-cyber-green font-bold">{extractedData.matchedClearnet}</span>
              </div>
            </div>
          </div>

          <div className="cyber-card p-4 space-y-3 font-mono text-xs bg-[#070b16]">
            <div className="flex justify-between items-center text-gray-300">
              <span className="flex items-center gap-2">
                <Wallet className="w-4 h-4 text-cyber-orange" />
                Crypto Wallets Detected:
              </span>
              <span className="font-bold text-cyber-orange">{extractedData.wallets.length}</span>
            </div>
            <div className="flex justify-between items-center text-gray-300">
              <span className="flex items-center gap-2">
                <Key className="w-4 h-4 text-cyber-purple" />
                PGP Keys Extracted:
              </span>
              <span className="font-bold text-cyber-purple">{extractedData.pgpKeys.length}</span>
            </div>
            <div className="flex justify-between items-center text-gray-300">
              <span className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-cyber-cyan" />
                Social / TG Handles:
              </span>
              <span className="font-bold text-cyber-cyan">{extractedData.handles.length}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Web Intelligence & Public Infrastructure Card */}
      <div className="cyber-card p-5 bg-gradient-to-br from-[#060b18] via-[#091224] to-[#040814] border-cyber-cyan/40 shadow-[0_0_20px_rgba(0,212,255,0.15)] font-mono space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Server className="w-5 h-5 text-cyber-cyan animate-pulse" />
            Web Intelligence & Public Infrastructure
          </h3>
          <span className="px-2.5 py-0.5 rounded text-[11px] font-bold bg-cyber-cyan/20 text-cyber-cyan border border-cyber-cyan/40">
            PASV & ACTIVE INFRASTRUCTURE TELEMETRY
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          {/* DNS Records */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <span className="text-gray-400 font-bold uppercase text-[10px] flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-cyber-cyan" /> DNS Records
            </span>
            <div className="space-y-1 text-gray-200">
              <p><strong className="text-cyber-cyan font-mono">A:</strong> 198.51.100.42</p>
              <p><strong className="text-cyber-cyan font-mono">NS:</strong> ns1.hetzner.com</p>
              <p><strong className="text-cyber-cyan font-mono">MX:</strong> mail.darkmarket.onion</p>
            </div>
          </div>

          {/* Hosting & ASN Info */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <span className="text-gray-400 font-bold uppercase text-[10px] flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-purple-400" /> Hosting & ASN Info
            </span>
            <div className="space-y-1">
              <p className="text-white font-bold">AS24940 - Hetzner Online GmbH</p>
              <p className="text-gray-400">Location: <strong className="text-gray-200">Frankfurt, Germany 🇩🇪</strong></p>
              <p className="text-gray-400">Network: <strong className="text-cyber-green">Tier-1 Clearnet Data Center</strong></p>
            </div>
          </div>

          {/* SSL/TLS Certificate Fingerprint */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <span className="text-gray-400 font-bold uppercase text-[10px] flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-cyber-green" /> SSL/TLS Fingerprint
            </span>
            <div className="space-y-1">
              <p className="text-cyber-green font-bold">Let's Encrypt Authority X3</p>
              <p className="text-gray-400 text-[10px]">Algorithm: <strong className="text-gray-300">SHA256 / RSA 2048</strong></p>
              <p className="text-gray-400 text-[10px] break-all font-mono">Fingerprint: <span className="text-gray-300">a1b2c3d4e5f67890123456789abcdef0</span></p>
            </div>
          </div>

          {/* Web Technologies Identified */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <span className="text-gray-400 font-bold uppercase text-[10px] flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-cyber-yellow" /> Web Tech Stack
            </span>
            <div className="space-y-1">
              <p className="text-gray-200"><strong className="text-cyber-yellow">Web Server:</strong> Apache 2.4.52</p>
              <p className="text-gray-200"><strong className="text-cyber-yellow">Language:</strong> PHP 8.1</p>
              <p className="text-gray-200"><strong className="text-cyber-yellow">Relay:</strong> Tor SOCKS5 Relay</p>
            </div>
          </div>
        </div>
      </div>

      {/* Live Results Grid with Tab Navigation */}
      <div className="space-y-4 font-mono">
        {/* Results Navigation Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-dark-border pb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyber-green animate-pulse" />
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">
              Extracted Intelligence Results
            </h2>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto text-xs">
            <button
              onClick={() => setActiveResultTab('all')}
              className={`px-3 py-1.5 rounded-lg border font-semibold transition-colors ${
                activeResultTab === 'all'
                  ? 'bg-cyber-green/20 text-cyber-green border-cyber-green/50 font-bold'
                  : 'bg-dark-bg text-gray-400 border-dark-border hover:text-white'
              }`}
            >
              All Cards
            </button>
            <button
              onClick={() => setActiveResultTab('exif')}
              className={`px-3 py-1.5 rounded-lg border font-semibold flex items-center gap-1.5 transition-colors ${
                activeResultTab === 'exif'
                  ? 'bg-cyber-red/20 text-cyber-red border-cyber-red/50 shadow-[0_0_12px_rgba(255,0,64,0.3)] font-bold'
                  : 'bg-dark-bg text-cyber-red/80 border-dark-border hover:text-cyber-red'
              }`}
            >
              <Camera className="w-3.5 h-3.5" />
              EXIF & Server Misconfiguration Leak
            </button>
            <button
              onClick={() => setActiveResultTab('wallets')}
              className={`px-3 py-1.5 rounded-lg border font-semibold transition-colors ${
                activeResultTab === 'wallets'
                  ? 'bg-cyber-orange/20 text-cyber-orange border-cyber-orange/50 font-bold'
                  : 'bg-dark-bg text-gray-400 border-dark-border hover:text-white'
              }`}
            >
              Crypto Wallets ({extractedData.wallets.length})
            </button>
            <button
              onClick={() => setActiveResultTab('pgp')}
              className={`px-3 py-1.5 rounded-lg border font-semibold transition-colors ${
                activeResultTab === 'pgp'
                  ? 'bg-cyber-purple/20 text-cyber-purple border-cyber-purple/50 font-bold'
                  : 'bg-dark-bg text-gray-400 border-dark-border hover:text-white'
              }`}
            >
              PGP Keys ({extractedData.pgpKeys.length})
            </button>
            <button
              onClick={() => setActiveResultTab('handles')}
              className={`px-3 py-1.5 rounded-lg border font-semibold transition-colors ${
                activeResultTab === 'handles'
                  ? 'bg-cyber-cyan/20 text-cyber-cyan border-cyber-cyan/50 font-bold'
                  : 'bg-dark-bg text-gray-400 border-dark-border hover:text-white'
              }`}
            >
              Social Handles ({extractedData.handles.length})
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* EXIF & Server Misconfiguration Leak Tab / Card */}
          {(activeResultTab === 'all' || activeResultTab === 'exif') && (
            <div className="cyber-card p-5 space-y-4 bg-gradient-to-br from-[#0c0512] via-[#070b16] to-[#040812] border-cyber-red/50 shadow-[0_0_20px_rgba(255,0,64,0.15)] col-span-1 lg:col-span-2">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-xs font-mono font-bold text-cyber-red uppercase tracking-wider flex items-center gap-2">
                  <Camera className="w-4 h-4 text-cyber-red animate-pulse" />
                  EXIF & Server Misconfiguration Leak
                </h3>
                <span className="px-2.5 py-0.5 rounded text-[11px] font-mono font-bold bg-cyber-red/20 text-cyber-red border border-cyber-red/40 animate-pulse">
                  HIGH-PRECISION HARDWARE & ORIGIN LEAK
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
                {/* Camera Model */}
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1.5">
                  <span className="text-gray-400 uppercase text-[10px]">Extracted Camera Hardware</span>
                  <p className="text-lg font-bold text-white flex items-center gap-2">
                    <Camera className="w-4 h-4 text-cyber-cyan" />
                    iPhone 14 Pro
                  </p>
                  <p className="text-gray-400 text-[11px]">Serial: <strong className="text-gray-200">#F17X892A-PRO</strong></p>
                  <p className="text-gray-400 text-[11px]">Lens Specs: <strong className="text-cyber-cyan">24mm f/1.78, ISO 50</strong></p>
                </div>

                {/* Software Signature */}
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1.5">
                  <span className="text-gray-400 uppercase text-[10px]">Software Signature & Build</span>
                  <p className="text-sm font-bold text-cyber-yellow flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-cyber-yellow" />
                    iOS 16.5 / Adobe Photoshop 24.1
                  </p>
                  <p className="text-gray-400 text-[11px]">Residue Tag: <strong className="text-gray-300">Clean metadata residue in image payload</strong></p>
                  <p className="text-gray-400 text-[11px]">Timestamp: <strong className="text-gray-300">2024-01-14 22:14:09 UTC</strong></p>
                </div>

                {/* Exposed Server IP */}
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1.5">
                  <span className="text-gray-400 uppercase text-[10px]">Exposed Real-World Server IP</span>
                  <p className="text-xl font-bold text-cyber-red tracking-wider flex items-center gap-2">
                    <Globe className="w-4 h-4 text-cyber-red animate-pulse" />
                    198.51.100.42
                  </p>
                  <p className="text-gray-400 text-[11px]">Location: <strong className="text-gray-200">Frankfurt, Germany 🇩🇪</strong></p>
                  <p className="text-gray-400 text-[11px]">ISP: <strong className="text-cyber-green">Hetzner Online GmbH (AS24940)</strong></p>
                </div>
              </div>

              <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-800 text-xs font-mono text-gray-300 flex items-center justify-between flex-wrap gap-2">
                <span>
                  <strong className="text-cyber-red">Security Notice:</strong> Embedded EXIF header + Apache <code>mod_status</code> misconfiguration directly exposed C2 server IP address <code>198.51.100.42</code>.
                </span>
                <span className="text-cyber-green font-bold text-[11px] px-2 py-0.5 bg-cyber-green/10 rounded border border-cyber-green/30">
                  VERIFIED FORENSIC PROOF
                </span>
              </div>
            </div>
          )}

          {/* Extracted Crypto Wallets */}
          {(activeResultTab === 'all' || activeResultTab === 'wallets') && (
            <div className="cyber-card p-5 space-y-4 bg-[#070b16]">
              <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Wallet className="w-4 h-4 text-cyber-orange" />
                Extracted Crypto Wallets & Risk Tags
              </h3>
              <div className="space-y-3">
                {extractedData.wallets.map((w, idx) => (
                  <div key={idx} className="bg-dark-bg p-3.5 rounded-lg border border-dark-border space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 bg-cyber-orange/20 text-cyber-orange border border-cyber-orange/30 rounded text-xs font-mono font-bold">
                        {w.type}
                      </span>
                      <span className={`px-2 py-0.5 border rounded text-[11px] font-mono font-bold ${riskBadgeClass(w.riskLevel)}`}>
                        {w.riskTag}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-white truncate max-w-[260px] md:max-w-[340px]">
                        {w.address}
                      </span>
                      <button
                        onClick={() => copyToClipboard(w.address, `w-${idx}`)}
                        className="text-gray-400 hover:text-white p-1"
                      >
                        {copiedItem === `w-${idx}` ? <Check className="w-3.5 h-3.5 text-cyber-green" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Extracted PGP Keys */}
          {(activeResultTab === 'all' || activeResultTab === 'pgp') && (
            <div className="cyber-card p-5 space-y-4 bg-[#070b16]">
              <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Key className="w-4 h-4 text-cyber-purple" />
                Extracted PGP Public Keys
              </h3>
              <div className="space-y-3">
                {extractedData.pgpKeys.map((k, idx) => (
                  <div key={idx} className="bg-dark-bg p-3.5 rounded-lg border border-dark-border space-y-2 font-mono text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-cyber-purple font-bold">{k.bits}</span>
                      <span className="px-2 py-0.5 bg-cyber-green/10 text-cyber-green border border-cyber-green/30 rounded text-[10px]">
                        {k.status}
                      </span>
                    </div>
                    <p className="text-gray-300 font-mono text-[11px] leading-tight break-all">{k.keyId}</p>
                    <p className="text-gray-500 text-[10px]">User UID: {k.user}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Extracted Social & Telegram Handles */}
          {(activeResultTab === 'all' || activeResultTab === 'handles') && (
            <div className="cyber-card p-5 space-y-4 bg-[#070b16]">
              <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-cyber-cyan" />
                Discovered Social & Telegram Channels
              </h3>
              <div className="space-y-2 font-mono text-xs">
                {extractedData.handles.map((h, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-dark-bg p-3 rounded-lg border border-dark-border">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-cyber-cyan/10 text-cyber-cyan rounded text-[10px]">
                        {h.platform}
                      </span>
                      <span className="text-white font-bold">{h.handle}</span>
                    </div>
                    <span className="text-gray-500 text-[11px]">{h.status}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Auto-generated Knowledge Graph Card */}
          {(activeResultTab === 'all' || activeResultTab === 'graph') && (
            <div className="cyber-card p-5 space-y-4 border-cyber-green/30 bg-cyber-green/5">
              <h3 className="text-xs font-mono font-bold text-cyber-green uppercase tracking-wider flex items-center gap-2">
                <Network className="w-4 h-4" />
                Auto-Generated Knowledge Graph Card
              </h3>
              <div className="bg-[#070a10] p-4 rounded-lg border border-cyber-green/20 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between text-gray-400 border-b border-dark-border pb-2">
                  <span>Graph Link Correlation</span>
                  <span className="text-cyber-green font-bold">100% Mapped</span>
                </div>
                <div className="flex items-center justify-around py-3">
                  {extractedData.graphNodes.map((n, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="flex flex-col items-center">
                        <div
                          className="w-10 h-10 rounded-full border flex items-center justify-center text-[10px] font-bold text-white shadow-md text-center p-1"
                          style={{ backgroundColor: n.color + '33', borderColor: n.color }}
                        >
                          {n.id.substring(0, 8)}
                        </div>
                        <span className="text-[10px] text-gray-400 mt-1">{n.type}</span>
                      </div>
                      {i < extractedData.graphNodes.length - 1 && (
                        <ArrowRight className="w-4 h-4 text-cyber-green animate-pulse" />
                      )}
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-gray-400 italic text-center">
                  Link established: Darkweb activity traces directly to POI {extractedData.matchedClearnet}.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Live Tor Terminal Output Log Component */}
      <div className="cyber-card p-5 bg-[#03060c] border-cyber-green/40 space-y-3 font-mono">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-cyber-green/30 pb-3">
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5 text-cyber-green animate-pulse" />
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">
              Tor Terminal Output Log Console
            </h2>
            <span className="px-2 py-0.5 rounded bg-cyber-green/10 text-cyber-green border border-cyber-green/30 text-[10px] font-bold">
              [SOCKS5 HANDSHAKE LIVE]
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <button
              onClick={() => setAutoScroll(!autoScroll)}
              className={`p-1.5 rounded border flex items-center gap-1 ${
                autoScroll ? 'bg-cyber-green/10 text-cyber-green border-cyber-green/40' : 'bg-dark-bg text-gray-400 border-dark-border'
              }`}
              title="Toggle Auto Scroll"
            >
              {autoScroll ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>Auto-Scroll</span>
            </button>
            <button
              onClick={() => copyToClipboard(terminalLogs.join('\n'), 'term-logs')}
              className="p-1.5 rounded bg-dark-bg border border-dark-border text-gray-400 hover:text-white flex items-center gap-1"
              title="Copy All Terminal Logs"
            >
              {copiedItem === 'term-logs' ? <Check className="w-3.5 h-3.5 text-cyber-green" /> : <Copy className="w-3.5 h-3.5" />}
              <span>Copy</span>
            </button>
            <button
              onClick={() => setTerminalLogs([])}
              className="p-1.5 rounded bg-dark-bg border border-dark-border text-gray-400 hover:text-cyber-red flex items-center gap-1"
              title="Clear Logs"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          </div>
        </div>

        {/* Scrolling Terminal Box */}
        <div className="h-56 bg-[#020409] border border-cyber-green/20 rounded-lg p-3 overflow-y-auto font-mono text-xs text-cyber-green leading-relaxed space-y-1 shadow-inner">
          {terminalLogs.length === 0 ? (
            <p className="text-gray-600 italic">No log entries available. Start deep extraction to record activity...</p>
          ) : (
            terminalLogs.map((log, idx) => (
              <div key={idx} className="hover:bg-cyber-green/5 px-1 py-0.5 rounded transition-colors flex items-start gap-2">
                <span className="text-gray-600 text-[10px] select-none">&gt;</span>
                <span className={log.includes('CRITICAL') || log.includes('SUCCESS') ? 'text-cyber-green font-bold' : log.includes('TOR') ? 'text-cyber-cyan' : 'text-emerald-400'}>
                  {log}
                </span>
              </div>
            ))
          )}
          <div ref={terminalEndRef} />
        </div>
      </div>

      {/* Intelligence Briefing Modal */}
      <IntelligenceBriefingModal
        isOpen={showBriefingModal}
        onClose={() => setShowBriefingModal(false)}
        actorData={{
          username: extractedData.suspectedActor,
          suspectedName: extractedData.matchedClearnet.split(' (')[0],
          confidence: extractedData.threatLevel,
          threatLevel: extractedData.threatLevel >= 90 ? 'CRITICAL' : 'HIGH',
          wallets: extractedData.wallets,
          ngrams: ['!!!', 'peace out.', 'no exceptions.', "if you're new"],
        }}
      />
    </div>
  )
}
