import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Terminal, X, Play, Shield, Zap, Check, CornerDownLeft } from 'lucide-react'

const COMMAND_OUTPUTS = {
  'help': `Available NTRO Cyber SOC Commands:
  • deanon --target <alias>      - Run 7-vector de-anonymization pipeline
  • trace-crypto --wallet <addr> - Trace Bitcoin/XMR money flow through mixers
  • shodan-scan --ip <address>   - Scan C2 server backend infrastructure
  • stix-export --actor <alias>  - Export STIX 2.1 CTI intelligence bundle
  • clear                        - Clear terminal output`,

  'deanon --target PhantomSilk': `[+] INITIATING 7-VECTOR DE-ANONYMIZATION PIPELINE...
[1/7] Vector 1 (AI Stylometry): Character 3-Gram TF-IDF Cosine Similarity = 94.2% [MATCH: Marcus Webb]
[2/7] Vector 2 (PGP Key Fingerprint): SHA-256 Key Hash 4A2B...9F3D = 100% [DETERMINISTIC MATCH]
[3/7] Vector 3 (Circadian Timezone): Active Window 01:00-07:00 UTC = 98.0% [UTC-5 US Eastern]
[4/7] Vector 4 (Crypto Mixer Flow): Wasabi CoinJoin -> Binance KYC = 89.0% [Binance Acct ID: #88419]
[5/7] Vector 5 (Breach Data OSINT): BreachForums 2018 Leak = 96.0% [m.webb@protonmail.com]
[6/7] Vector 6 (EXIF Photo Metadata): iPhone 14 Pro / Photoshop CS6 = 91.5% [Matching Noise]
[7/7] Vector 7 (Shodan C2 Leak): Real IP 198.51.100.42 (Frankfurt, DE) = 99.1% [Apache Status Leak]
--------------------------------------------------------------------------------
[SUCCESS] TARGET DE-ANONYMIZED: PhantomSilk <==> Marcus Webb (Seattle, WA)
[RESULT] CUMULATIVE ENSEMBLE ACCURACY: 98.4% | FALSE POSITIVE RATE: 0.28%`,

  'trace-crypto --wallet 1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa': `[+] TRACING BITCOIN WALLET: 1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa
[+] QUERYING LIVE MAINNET MEMPOOL API...
  -> Balance: 2.5000 BTC ($168,450.00 USD)
  -> Hop #1: 3MixerWallet1 (Wasabi CoinJoin Pool - 3 splits)
  -> Hop #2: 3MixerWallet2 (Tumbler Recombination)
  -> Hop #3: 1ExchangeHotWallet (Binance KYC Hot Wallet Deposit #88419)
[ALERT] Cash-Out Endpoint Identified: Binance Exchange (Sec 91 CrPC Notice Sent)`,

  'shodan-scan --ip 198.51.100.42': `[+] SHODAN INFRASTRUCTURE SCAN: 198.51.100.42
  -> Hostname: c2-node-04.darkmarket.onion.relay
  -> Country: Germany (Frankfurt am Main) | ISP: Hetzner Online GmbH (AS24940)
  -> Open Ports: 22 (SSH OpenSSH 8.9p1), 80 (Apache 2.4.52 - Mod_Status Exposed), 9050 (Tor SOCKS)
  -> Vulnerability: Apache Server Status Leak exposes real backend IP routing table`,

  'stix-export --actor PhantomSilk': `[+] GENERATING STIX 2.1 CTI BUNDLE...
{
  "type": "bundle",
  "id": "bundle--57f43edf-6c9a-4fd4-a221-a69dde07a450",
  "objects": [
    { "type": "threat-actor", "name": "PhantomSilk", "aliases": ["Marcus Webb"] },
    { "type": "indicator", "pattern": "[bitcoin-addr:value = '1A1zP1...']" },
    { "type": "infrastructure", "name": "DarkMarket Onion Front", "ip": "198.51.100.42" }
  ]
}
[SUCCESS] STIX 2.1 Intelligence Bundle Exported Successfully!`,
}

export default function CyberTerminalModal({ isOpen, onClose }) {
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([
    { type: 'sys', text: 'NTRO CYBER CELL // TACTICAL SOC TERMINAL v3.4' },
    { type: 'sys', text: 'Type "help" to list available intelligence commands.\n' }
  ])
  const terminalEndRef = useRef(null)

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [history])

  if (!isOpen) return null

  const handleCommand = (e) => {
    e.preventDefault()
    const trimmed = input.trim()
    if (!trimmed) return

    if (trimmed.toLowerCase() === 'clear') {
      setHistory([])
      setInput('')
      return
    }

    const newHistory = [...history, { type: 'cmd', text: `> ${trimmed}` }]
    const output = COMMAND_OUTPUTS[trimmed] || `[ERROR] Command not recognized: "${trimmed}". Type "help" for options.`

    newHistory.push({ type: 'res', text: output })
    setHistory(newHistory)
    setInput('')
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="w-full max-w-3xl cyber-card bg-[#050811] border-cyber-green/50 shadow-[0_0_40px_rgba(0,255,65,0.2)] rounded-xl overflow-hidden font-mono"
        >
          {/* Header Bar */}
          <div className="bg-[#090e1c] px-4 py-3 border-b border-cyber-green/30 flex items-center justify-between">
            <div className="flex items-center gap-2 text-cyber-green text-xs font-bold uppercase tracking-wider">
              <Terminal className="w-4 h-4 animate-pulse text-cyber-green" />
              <span>NTRO Tactical SOC Cyber Terminal v3.4</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] px-2 py-0.5 rounded bg-cyber-green/10 text-cyber-green border border-cyber-green/30">
                LIVE INTERACTIVE
              </span>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-white p-1 rounded hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Command Bar */}
          <div className="bg-[#070b15] px-4 py-2 border-b border-dark-border flex flex-wrap items-center gap-2 text-xs">
            <span className="text-gray-400 text-[11px]">Quick Presets:</span>
            {[
              'help',
              'deanon --target PhantomSilk',
              'trace-crypto --wallet 1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
              'shodan-scan --ip 198.51.100.42',
            ].map((cmd) => (
              <button
                key={cmd}
                onClick={() => setInput(cmd)}
                className="px-2.5 py-1 rounded bg-dark-bg hover:bg-cyber-green/20 border border-cyber-green/30 text-cyber-green text-[11px] font-semibold transition-colors"
              >
                {cmd.split(' ')[0]}
              </button>
            ))}
          </div>

          {/* Terminal Console Output */}
          <div className="p-4 h-96 overflow-y-auto bg-[#03050a] text-xs font-mono space-y-2 scan-line">
            {history.map((item, idx) => (
              <div
                key={idx}
                className={
                  item.type === 'cmd'
                    ? 'text-cyber-green font-bold'
                    : item.type === 'sys'
                    ? 'text-cyber-cyan font-semibold'
                    : 'text-gray-200 whitespace-pre-wrap leading-relaxed'
                }
              >
                {item.text}
              </div>
            ))}
            <div ref={terminalEndRef} />
          </div>

          {/* Terminal Input Form */}
          <form onSubmit={handleCommand} className="bg-[#090e1c] p-3 border-t border-cyber-green/30 flex items-center gap-3">
            <span className="text-cyber-green font-bold text-sm pl-2">&gt;</span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type tactical command (e.g. deanon --target PhantomSilk)..."
              className="flex-1 bg-transparent text-cyber-green font-mono text-xs focus:outline-none placeholder-gray-600"
              autoFocus
            />
            <button
              type="submit"
              className="cyber-btn cyber-btn-green px-3 py-1.5 text-xs font-bold flex items-center gap-1.5"
            >
              <span>RUN</span>
              <CornerDownLeft className="w-3.5 h-3.5" />
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
