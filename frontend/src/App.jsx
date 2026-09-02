import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import InvestigationBoard from './pages/InvestigationBoard'
import StylometryEngine from './pages/StylometryEngine'
import CryptoTracker from './pages/CryptoTracker'
import ThreatActors from './pages/ThreatActors'
import ActorDetail from './pages/ActorDetail'
import OsintScraper from './pages/OsintScraper'
import IocManager from './pages/IocManager'
import CyberTerminalModal from './components/CyberTerminalModal'
import AuditLogModal from './components/AuditLogModal'
import { Volume2, VolumeX, ShieldAlert, Terminal, FileText } from 'lucide-react'

export default function App() {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false)
  const [isTerminalOpen, setIsTerminalOpen] = useState(false)
  const [isAuditLogOpen, setIsAuditLogOpen] = useState(false)

  const handlePlayVoiceBriefing = () => {
    if ('speechSynthesis' in window) {
      if (isPlayingAudio) {
        window.speechSynthesis.cancel()
        setIsPlayingAudio(false)
        return
      }

      window.speechSynthesis.cancel()
      const text = "NTRO De-Anonymization System Status: All vectors active. Target PhantomSilk successfully de-anonymized. High confidence correlation found linking dark web vendor to Marcus Webb. Multi-vector ensemble accuracy: ninety-eight point four percent. Classified evidence dossier generated."
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.92
      utterance.pitch = 0.95

      const voices = window.speechSynthesis.getVoices()
      const englishVoice = voices.find(v => v.lang.includes('en') && (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Daniel') || v.name.includes('Alex')))
      if (englishVoice) utterance.voice = englishVoice

      utterance.onstart = () => setIsPlayingAudio(true)
      utterance.onend = () => setIsPlayingAudio(false)
      utterance.onerror = () => setIsPlayingAudio(false)

      window.speechSynthesis.speak(utterance)
    } else {
      alert("Audio Voice Synthesis is not supported in this browser.")
    }
  }

  return (
    <div className="flex min-h-screen bg-dark-bg">
      <Sidebar />
      <main className="flex-1 ml-64 p-6 overflow-auto matrix-bg flex flex-col">
        {/* Cyber Terminal Modal */}
        <CyberTerminalModal isOpen={isTerminalOpen} onClose={() => setIsTerminalOpen(false)} />

        {/* Audit Log Modal */}
        <AuditLogModal isOpen={isAuditLogOpen} onClose={() => setIsAuditLogOpen(false)} />

        {/* Top Scrolling Cyber Ticker & Audio AI Voice Briefing Trigger Bar */}
        <div className="mb-5 bg-[#070b16]/90 border border-cyber-green/30 rounded-xl p-2.5 flex items-center justify-between gap-4 backdrop-blur-md shadow-glow-green">
          {/* Ticker marquee */}
          <div className="flex items-center gap-3 overflow-hidden flex-1 font-mono text-xs">
            <span className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-cyber-red/20 text-cyber-red border border-cyber-red/40 font-bold uppercase tracking-wider animate-pulse flex-shrink-0">
              <ShieldAlert className="w-3.5 h-3.5" />
              LIVE CTI FEED
            </span>
            <div className="truncate text-gray-300">
              <span className="text-cyber-green font-bold">[DE-ANONYMIZED]</span> Target PhantomSilk matched to Marcus Webb (94.2% Stylometry) ── <span className="text-cyber-orange font-bold">[CRYPTO MIXER]</span> 2.5 BTC tracked to Binance KYC exit ── <span className="text-cyber-cyan font-bold">[SHODAN C2 LEAK]</span> Real IP 198.51.100.42 exposed in Frankfurt
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {/* Open Audit Log Modal Button */}
            <button
              onClick={() => setIsAuditLogOpen(true)}
              className="flex items-center gap-1.5 text-xs font-bold py-1.5 px-3 rounded-lg bg-cyber-green/10 border border-cyber-green/40 text-cyber-green hover:bg-cyber-green/20 transition-all duration-300 shadow-[0_0_15px_rgba(0,255,65,0.15)] cursor-pointer"
              title="Open Enterprise SOC Audit Logs"
            >
              <FileText className="w-4 h-4 text-cyber-green" />
              <span>📜 Audit Logs</span>
            </button>

            {/* Open Cyber Terminal Button */}
            <button
              onClick={() => setIsTerminalOpen(true)}
              className="flex items-center gap-1.5 text-xs font-bold py-1.5 px-3 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/40 text-cyber-cyan hover:bg-cyber-cyan/20 transition-all duration-300 shadow-[0_0_15px_rgba(0,212,255,0.15)] cursor-pointer"
              title="Open Interactive Cyber SOC Terminal"
            >
              <Terminal className="w-4 h-4 text-cyber-cyan animate-pulse" />
              <span>💻 Cyber SOC Terminal</span>
            </button>

            {/* AI Voice Briefing Button */}
            <button
              onClick={handlePlayVoiceBriefing}
              className={`flex items-center gap-2 text-xs font-bold py-1.5 px-3.5 rounded-lg transition-all duration-300 flex-shrink-0 ${
                isPlayingAudio
                  ? 'bg-cyber-green text-dark-bg shadow-[0_0_15px_rgba(0,255,65,0.8)] animate-pulse'
                  : 'bg-cyber-green/10 border border-cyber-green/40 text-cyber-green hover:bg-cyber-green/20'
              }`}
              title="Play Audio Tactical Intelligence Briefing"
            >
              {isPlayingAudio ? (
                <>
                  <VolumeX className="w-4 h-4 text-dark-bg animate-spin" />
                  <span>Stop Voice Briefing</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 text-cyber-green" />
                  <span>🔊 AI Audio Voiceover Briefing</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="relative z-10 flex-1">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/scraper" element={<OsintScraper />} />
            <Route path="/investigation" element={<InvestigationBoard />} />
            <Route path="/stylometry" element={<StylometryEngine />} />
            <Route path="/crypto" element={<CryptoTracker />} />
            <Route path="/iocs" element={<IocManager />} />
            <Route path="/actors" element={<ThreatActors />} />
            <Route path="/actors/:id" element={<ActorDetail />} />
          </Routes>
        </div>
      </main>
    </div>
  )
}

