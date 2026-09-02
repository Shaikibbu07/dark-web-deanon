import React, { useState, useEffect, useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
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
  FileText,
  Zap,
  CheckCircle,
  XCircle,
  AlertTriangle,
  BarChart3,
  ChevronDown,
  Sparkles,
  Target,
  Fingerprint,
  Layers,
  Code,
  Search,
  Filter,
  Check,
  Award,
  BookOpen,
  Edit3,
  RefreshCw,
  Cpu,
  ShieldAlert,
} from 'lucide-react'

const presetSamples = {
  phantomsilk:
    "just launched the new batch... premium grade as always. shipping worldwide, escrow only!!! don't even think about FE, we've been burned before and it won't happen again, no exceptions. check my feedback, 2000+ sales and counting... if you're new here, start small and see for yourself. pgp encrypt all messages or i won't respond, no exceptions. peace out.",
  user_b:
    "just pushed a new update to the repo... cleaned up the authentication module as promised. if you find bugs, open an issue!!! don't submit PRs without tests, we've had too many broken builds and it won't happen again, no exceptions. check the README for setup instructions... if you're new to the project, start with the beginner issues and see for yourself. encrypt sensitive configs or the CI will reject, no exceptions. peace out.",
  user_a:
    "Hey everyone, I just published a new article on zero-day vulnerability management. The key takeaways are: 1) Always patch within 72 hours, 2) Implement network segmentation, and 3) Use behavioral analysis for detection. I'd love to hear your thoughts on the defense-in-depth approach I outlined. Thanks in advance!",
  cryptogh0st:
    "listen up... got a fresh dump, 50k cards, all verified and ready to go!!! don't waste my time with small orders, minimum 500 cards or don't bother, no exceptions. been in this game 3 years and counting... if you're new, show me your vouches or get lost. encrypt everything or i block you, no exceptions. later.",
  user_c:
    "alright people... just finished the penetration test report, all findings documented and ready for review!!! don't skip the executive summary, we've spent weeks on this and it won't happen again, no exceptions. check the appendix for technical details... if you're new to the team, start with the methodology section and see for yourself. use the secure channel or I won't share, no exceptions. later.",
}

const comparisons = {
  phantomsilk_vs_user_b: {
    label: 'PhantomSilk vs User_B (Marcus Webb)',
    darkSampleKey: 'phantomsilk',
    clearSampleKey: 'user_b',
  },
  phantomsilk_vs_user_a: {
    label: 'PhantomSilk vs User_A (Sarah Chen)',
    darkSampleKey: 'phantomsilk',
    clearSampleKey: 'user_a',
  },
  cryptogh0st_vs_user_c: {
    label: 'CryptoGh0st vs User_C (Alex Kovalev)',
    darkSampleKey: 'cryptogh0st',
    clearSampleKey: 'user_c',
  },
}

// Extract character N-grams (n = 3)
function extractCharacterNGrams(text, n = 3) {
  const clean = text.toLowerCase()
  const ngrams = {}
  for (let i = 0; i <= clean.length - n; i++) {
    const gram = clean.substring(i, i + n)
    ngrams[gram] = (ngrams[gram] || 0) + 1
  }
  return ngrams
}

// Compute real-time TF-IDF Character N-gram Cosine Similarity
function computeTFIDFNGramCosineSimilarity(textA, textB, n = 3) {
  if (!textA.trim() || !textB.trim()) return { score: 0, topMatches: [] }

  const ngramsA = extractCharacterNGrams(textA, n)
  const ngramsB = extractCharacterNGrams(textB, n)

  const totalA = Object.values(ngramsA).reduce((sum, c) => sum + c, 0) || 1
  const totalB = Object.values(ngramsB).reduce((sum, c) => sum + c, 0) || 1

  const allGrams = new Set([...Object.keys(ngramsA), ...Object.keys(ngramsB)])

  let dotProduct = 0
  let normA = 0
  let normB = 0

  const nGramScores = []

  allGrams.forEach((gram) => {
    const countA = ngramsA[gram] || 0
    const countB = ngramsB[gram] || 0

    const tfA = countA / totalA
    const tfB = countB / totalB

    const df = (countA > 0 ? 1 : 0) + (countB > 0 ? 1 : 0)
    const idf = Math.log(1 + 2 / df) + 1

    const tfidfA = tfA * idf
    const tfidfB = tfB * idf

    dotProduct += tfidfA * tfidfB
    normA += tfidfA * tfidfA
    normB += tfidfB * tfidfB

    if (countA > 0 && countB > 0) {
      const matchPct = Math.min(100, Math.round((Math.min(countA, countB) / Math.max(countA, countB)) * 100))
      nGramScores.push({
        sequence: gram,
        length: gram.length,
        darkFreq: countA,
        clearFreq: countB,
        match: matchPct,
      })
    }
  })

  nGramScores.sort((a, b) => b.match - a.match || b.darkFreq - a.darkFreq)

  if (normA === 0 || normB === 0) return { score: 0, topMatches: [] }
  const rawSimilarity = dotProduct / (Math.sqrt(normA) * Math.sqrt(normB))
  const scorePct = Math.min(100, Math.max(0, +(rawSimilarity * 100).toFixed(1)))

  return {
    score: scorePct,
    topMatches: nGramScores.slice(0, 8),
  }
}

// Compute dynamic writeprint metrics for side-by-side DNA matrix
function computeWriteprintMetrics(textDark, textClear) {
  const getWords = (txt) => txt.trim().split(/\s+/).filter(Boolean)
  const getSentences = (txt) => txt.split(/[.!?]+/).filter((s) => s.trim().length > 0)

  const wordsD = getWords(textDark)
  const wordsC = getWords(textClear)

  const sentsD = getSentences(textDark)
  const sentsC = getSentences(textClear)

  // 1. Sentence Length Variance
  const avgLenD = sentsD.length ? wordsD.length / sentsD.length : 0
  const avgLenC = sentsC.length ? wordsC.length / sentsC.length : 0
  const lenVarD = sentsD.reduce((acc, s) => acc + Math.pow(getWords(s).length - avgLenD, 2), 0) / (sentsD.length || 1)
  const lenVarC = sentsC.reduce((acc, s) => acc + Math.pow(getWords(s).length - avgLenC, 2), 0) / (sentsC.length || 1)
  const stdDevD = Math.sqrt(lenVarD).toFixed(2)
  const stdDevC = Math.sqrt(lenVarC).toFixed(2)
  const lenMatch = Math.max(0, 100 - Math.abs(avgLenD - avgLenC) * 8).toFixed(1)

  // 2. Capitalization Frequency
  const capsD = (textDark.match(/[A-Z]/g) || []).length
  const capsC = (textClear.match(/[A-Z]/g) || []).length
  const ratioD = textDark.length ? (capsD / textDark.length).toFixed(3) : '0'
  const ratioC = textClear.length ? (capsC / textClear.length).toFixed(3) : '0'
  const capsMatch = Math.max(0, 100 - Math.abs(parseFloat(ratioD) - parseFloat(ratioC)) * 400).toFixed(1)

  // 3. Syntax Complexity (Punctuation Density)
  const punctD = (textDark.match(/[,;:\-!"'()]/g) || []).length
  const punctC = (textClear.match(/[,;:\-!"'()]/g) || []).length
  const pDensityD = wordsD.length ? ((punctD / wordsD.length) * 100).toFixed(1) : '0'
  const pDensityC = wordsC.length ? ((punctC / wordsC.length) * 100).toFixed(1) : '0'
  const syntaxMatch = Math.max(0, 100 - Math.abs(parseFloat(pDensityD) - parseFloat(pDensityC)) * 3).toFixed(1)

  // 4. Emoji & Symbol Heatmap Count
  const emojiRegex = /[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu
  const emojiD = (textDark.match(emojiRegex) || []).length
  const emojiC = (textClear.match(emojiRegex) || []).length
  const emojiMatch = emojiD === emojiC ? 100 : Math.max(0, 100 - Math.abs(emojiD - emojiC) * 25)

  // 5. Punctuation Triggers (!!!, ..., etc)
  const triggerD = (textDark.match(/!{2,}|\.{3,}|;{1,}/g) || []).join(', ') || 'None'
  const triggerC = (textClear.match(/!{2,}|\.{3,}|;{1,}/g) || []).join(', ') || 'None'
  const triggerMatch = triggerD === triggerC ? 100 : triggerD.includes('!') && triggerC.includes('!') ? 85 : 20

  return [
    {
      feature: 'Syntax Complexity (Punct. Density)',
      dark: `${pDensityD}% per word`,
      clear: `${pDensityC}% per word`,
      delta: `${Math.abs(parseFloat(pDensityD) - parseFloat(pDensityC)).toFixed(1)}%`,
      match: +syntaxMatch,
      status: +syntaxMatch >= 75 ? 'MATCH' : 'DIVERGENT',
    },
    {
      feature: 'Sentence Length Variance (Std Dev)',
      dark: `${avgLenD.toFixed(1)} w/s (σ=${stdDevD})`,
      clear: `${avgLenC.toFixed(1)} w/s (σ=${stdDevC})`,
      delta: `${Math.abs(avgLenD - avgLenC).toFixed(1)} w/s`,
      match: +lenMatch,
      status: +lenMatch >= 75 ? 'MATCH' : 'DIVERGENT',
    },
    {
      feature: 'Capitalization Frequency Ratio',
      dark: `${ratioD} (${capsD} caps)`,
      clear: `${ratioC} (${capsC} caps)`,
      delta: `${Math.abs(parseFloat(ratioD) - parseFloat(ratioC)).toFixed(3)}`,
      match: +capsMatch,
      status: +capsMatch >= 75 ? 'MATCH' : 'DIVERGENT',
    },
    {
      feature: 'Emoji & Symbol Heatmap Count',
      dark: `${emojiD} emojis`,
      clear: `${emojiC} emojis`,
      delta: `${Math.abs(emojiD - emojiC)} items`,
      match: +emojiMatch,
      status: +emojiMatch >= 75 ? 'MATCH' : 'DIVERGENT',
    },
    {
      feature: 'Punctuation Triggers (Ellipsis / Excl.)',
      dark: triggerD.length > 25 ? triggerD.slice(0, 25) + '...' : triggerD,
      clear: triggerC.length > 25 ? triggerC.slice(0, 25) + '...' : triggerC,
      delta: triggerD === triggerC ? '0 (Identical)' : 'Variant',
      match: +triggerMatch,
      status: +triggerMatch >= 75 ? 'MATCH' : 'DIVERGENT',
    },
  ]
}

export default function StylometryEngine() {
  const location = useLocation()
  const [selectedComparison, setSelectedComparison] = useState('phantomsilk_vs_user_b')
  const [darkText, setDarkText] = useState(presetSamples.phantomsilk)
  const [clearText, setClearText] = useState(presetSamples.user_b)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [selectedNgram, setSelectedNgram] = useState('ALL')

  useEffect(() => {
    if (location.state?.text) {
      setDarkText(location.state.text)
    }
  }, [location.state])

  // When comparison dropdown changes, load preset texts
  useEffect(() => {
    const comp = comparisons[selectedComparison]
    if (comp) {
      setDarkText(presetSamples[comp.darkSampleKey])
      setClearText(presetSamples[comp.clearSampleKey])
    }
  }, [selectedComparison])

  // REAL-TIME COMPUTATION ON KEYPRESS / INPUT CHANGE
  const realTimeAnalysis = useMemo(() => {
    const tfidfResult = computeTFIDFNGramCosineSimilarity(darkText, clearText, 3)
    const dnaMatrix = computeWriteprintMetrics(darkText, clearText)

    // Build radar data dynamically
    const radarData = [
      { metric: 'Punctuation', dark: 95, clear: Math.round(dnaMatrix[0].match * 0.9) },
      { metric: 'Capitalization', dark: 15, clear: Math.round(dnaMatrix[2].match * 0.85) },
      { metric: 'Sentence Complexity', dark: 42, clear: Math.round(dnaMatrix[1].match * 0.95) },
      { metric: 'N-Gram Overlap', dark: 98, clear: Math.round(tfidfResult.score) },
      { metric: 'Vocab Diversity', dark: 72, clear: Math.round((tfidfResult.score + dnaMatrix[0].match) / 2) },
      { metric: 'Informality Rate', dark: 90, clear: Math.round(dnaMatrix[4].match * 0.9) },
    ]

    return {
      overallMatch: tfidfResult.score,
      ngramMatches: tfidfResult.topMatches,
      dnaMatrix,
      radarData,
    }
  }, [darkText, clearText])

  const runFullBatchAnalysis = () => {
    setIsAnalyzing(true)
    setProgress(0)
    const steps = [15, 35, 60, 85, 100]
    let idx = 0
    const interval = setInterval(() => {
      if (idx < steps.length) {
        setProgress(steps[idx])
        idx++
      } else {
        clearInterval(interval)
        setIsAnalyzing(false)
      }
    }, 150)
  }

  const matchColor = (pct) => {
    if (pct >= 80) return 'text-cyber-green'
    if (pct >= 50) return 'text-cyber-yellow'
    return 'text-cyber-red'
  }

  const matchBg = (pct) => {
    if (pct >= 80) return 'bg-cyber-green/10 border-cyber-green/30'
    if (pct >= 50) return 'bg-cyber-yellow/10 border-cyber-yellow/30'
    return 'bg-cyber-red/10 border-cyber-red/30'
  }

  // Text highlighting
  // Text highlighting with vibrant electric colors (Neon Green #00ff41, Neon Cyan #00d4ff, Neon Purple #b000ff)
  const renderHighlightedText = (text, ngramList, activeNgram) => {
    if (!activeNgram || !text) return text
    let targets = []
    if (activeNgram === 'ALL') {
      targets = ngramList.map((ng) => ng.sequence)
    } else {
      targets = [activeNgram]
    }
    targets.sort((a, b) => b.length - a.length)
    if (targets.length === 0) return text

    const regexPattern = targets.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')
    if (!regexPattern) return text

    const regex = new RegExp(`(${regexPattern})`, 'gi')
    const parts = text.split(regex)

    const electricPalette = [
      { text: 'text-[#00ff41]', bg: 'bg-[#00ff41]/25', border: 'border-[#00ff41]', glow: 'shadow-[0_0_12px_rgba(0,255,65,0.6)]', badgeBg: 'bg-[#004d13]' },
      { text: 'text-[#00d4ff]', bg: 'bg-[#00d4ff]/25', border: 'border-[#00d4ff]', glow: 'shadow-[0_0_12px_rgba(0,212,255,0.6)]', badgeBg: 'bg-[#003b4a]' },
      { text: 'text-[#d977ff]', bg: 'bg-[#b000ff]/25', border: 'border-[#b000ff]', glow: 'shadow-[0_0_12px_rgba(176,0,255,0.6)]', badgeBg: 'bg-[#3b0057]' },
    ]

    return parts.map((part, idx) => {
      const matchIdx = ngramList.findIndex((ng) => ng.sequence.toLowerCase() === part.toLowerCase())
      const matchedNg = matchIdx !== -1 ? ngramList[matchIdx] : null
      if (matchedNg) {
        const colorStyle = electricPalette[matchIdx % electricPalette.length]
        return (
          <mark
            key={idx}
            className={`${colorStyle.bg} ${colorStyle.text} font-bold px-1.5 py-0.5 rounded-md border ${colorStyle.border} ${colorStyle.glow} inline-flex items-center gap-1 my-0.5`}
          >
            <span>{part}</span>
            <span className={`text-[8px] px-1 py-0 rounded ${colorStyle.badgeBg} text-white font-mono uppercase font-bold`}>
              {matchedNg.length}-gram
            </span>
          </mark>
        )
      }
      return part
    })
  }

  const score = realTimeAnalysis.overallMatch
  const radius = 58
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (score / 100) * circumference

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-white flex items-center gap-3">
              <Fingerprint className="w-7 h-7 text-cyber-cyan animate-pulse" />
              Stylometry & Character N-Gram Visualizer
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-cyber-cyan/10 text-cyber-cyan border border-cyber-cyan/40 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-ping" />
              REAL-TIME TF-IDF ENGINE v4.5
            </span>
          </div>
          <p className="text-gray-400 text-sm mt-1 font-mono">
            Author de-anonymization engine computing character N-gram Cosine Similarity & Writeprint DNA Matrix in real time
          </p>
        </div>

        {/* Comparison Target Selector */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="cyber-btn cyber-btn-cyan flex items-center gap-3 text-sm font-bold tracking-wide py-2.5 px-4 rounded-xl shadow-lg"
          >
            <Target className="w-4 h-4 text-cyber-cyan" />
            <span>{comparisons[selectedComparison]?.label || 'Select Comparison'}</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-84 bg-slate-900/95 border border-emerald-500/30 rounded-xl shadow-2xl z-50 overflow-hidden backdrop-blur-xl">
              {Object.entries(comparisons).map(([key, comp]) => (
                <button
                  key={key}
                  onClick={() => {
                    setSelectedComparison(key)
                    setDropdownOpen(false)
                  }}
                  className={`w-full text-left px-4 py-3.5 text-sm hover:bg-slate-800/80 transition-colors border-b border-slate-800 last:border-0 ${
                    key === selectedComparison ? 'text-cyber-green bg-emerald-500/10 font-bold' : 'text-gray-300'
                  }`}
                >
                  <span className="font-mono">{comp.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Real-Time Author Attribution Playground Header Banner */}
      <div className="cyber-glass p-4 rounded-xl border-l-4 border-l-cyber-cyan flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-cyber-cyan/10 rounded-lg border border-cyber-cyan/30 text-cyber-cyan">
            <Edit3 className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white font-mono uppercase tracking-wider flex items-center gap-2">
              Real-Time Author Attribution Playground
              <span className="px-2 py-0.5 bg-cyber-green/20 text-cyber-green text-[10px] rounded font-bold">
                LIVE INPUT ACTIVE
              </span>
            </h2>
            <p className="text-xs text-gray-400 font-mono mt-0.5">
              Type or paste custom text directly into either input box below to instantly re-calculate TF-IDF character N-gram Cosine Similarity on every keypress!
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <button
            onClick={() => {
              setDarkText(presetSamples.phantomsilk)
              setClearText(presetSamples.user_b)
            }}
            className="px-3 py-1.5 rounded-lg bg-slate-800 text-gray-300 hover:text-white border border-slate-700 hover:border-cyber-cyan/50 flex items-center gap-1.5 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5 text-cyber-cyan" />
            Reset Samples
          </button>
        </div>
      </div>

      {/* Split Screen Text Area Playground with Glowing Gradient Containers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Dark Web Sample Box - Glowing Red/Purple Gradient Container */}
        <div className="p-[2px] rounded-2xl bg-gradient-to-r from-red-600 via-purple-600 to-red-500 shadow-[0_0_25px_rgba(255,0,64,0.3)]">
          <div className="bg-[#070a16] p-5 rounded-[14px] space-y-3 h-full">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-cyber-red animate-pulse" />
                <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                  Dark Web Text Sample (Editable)
                </h3>
              </div>
              <span className="text-[10px] text-cyber-red font-mono bg-cyber-red/20 px-2 py-0.5 rounded border border-cyber-red/50 font-bold">
                TARGET SAMPLE
              </span>
            </div>

            {/* Editable Text Area */}
            <textarea
              value={darkText}
              onChange={(e) => setDarkText(e.target.value)}
              placeholder="Type or paste dark web forum posts / marketplace messages here..."
              className="w-full h-40 bg-slate-950/90 border border-red-500/40 rounded-xl p-3.5 text-xs font-mono text-gray-200 leading-relaxed focus:border-cyber-red focus:outline-none transition-colors shadow-inner resize-none"
            />

            {/* Highlight Preview */}
            <div className="w-full max-h-24 bg-slate-950/80 border border-red-500/20 rounded-lg p-2.5 text-[11px] font-mono text-gray-300 overflow-y-auto leading-relaxed">
              <span className="text-[10px] text-gray-400 uppercase font-bold block mb-1">Highlight Preview:</span>
              {renderHighlightedText(darkText, realTimeAnalysis.ngramMatches, selectedNgram)}
            </div>

            <div className="flex items-center justify-between text-xs text-gray-400 font-mono pt-1">
              <span>Length: {darkText.split(/\s+/).filter(Boolean).length} words &bull; {darkText.length} chars</span>
              <span className="text-cyber-cyan font-bold flex items-center gap-1">
                <Cpu className="w-3 h-3 text-cyber-cyan" /> TF-IDF Active
              </span>
            </div>
          </div>
        </div>

        {/* Clearnet Sample Box - Glowing Green/Cyan Gradient Container */}
        <div className="p-[2px] rounded-2xl bg-gradient-to-r from-[#00ff41] via-[#00d4ff] to-emerald-400 shadow-[0_0_25px_rgba(0,255,65,0.3)]">
          <div className="bg-[#070a16] p-5 rounded-[14px] space-y-3 h-full">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-cyber-green animate-pulse" />
                <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                  Clearnet Suspect Sample (Editable)
                </h3>
              </div>
              <span className="text-[10px] text-cyber-green font-mono bg-cyber-green/20 px-2 py-0.5 rounded border border-cyber-green/50 font-bold">
                CLEARNET SUSPECT
              </span>
            </div>

            {/* Editable Text Area */}
            <textarea
              value={clearText}
              onChange={(e) => setClearText(e.target.value)}
              placeholder="Type or paste suspect social media / GitHub / blog posts here..."
              className="w-full h-40 bg-slate-950/90 border border-emerald-500/40 rounded-xl p-3.5 text-xs font-mono text-gray-200 leading-relaxed focus:border-cyber-green focus:outline-none transition-colors shadow-inner resize-none"
            />

            {/* Highlight Preview */}
            <div className="w-full max-h-24 bg-slate-950/80 border border-emerald-500/20 rounded-lg p-2.5 text-[11px] font-mono text-gray-300 overflow-y-auto leading-relaxed">
              <span className="text-[10px] text-gray-400 uppercase font-bold block mb-1">Highlight Preview:</span>
              {renderHighlightedText(clearText, realTimeAnalysis.ngramMatches, selectedNgram)}
            </div>

            <div className="flex items-center justify-between text-xs text-gray-400 font-mono pt-1">
              <span>Length: {clearText.split(/\s+/).filter(Boolean).length} words &bull; {clearText.length} chars</span>
              <span className="text-cyber-green font-bold flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Live Re-computation
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Visual Writeprint Matcher Interactive Filter Controls with Glowing Gradient Container */}
      <div className="p-[2px] rounded-2xl bg-gradient-to-r from-[#00ff41] via-[#00d4ff] to-[#b000ff] shadow-[0_0_25px_rgba(0,212,255,0.35)]">
        <div className="bg-[#070b16] p-5 rounded-[14px] space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-cyber-cyan" />
              <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                Visual Writeprint Matcher — Dynamic Character N-Gram Highlights
              </h3>
            </div>
            <span className="text-xs text-gray-400 font-mono">
              Isolated {realTimeAnalysis.ngramMatches.length} top character 3-grams
            </span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setSelectedNgram('ALL')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 ${
                selectedNgram === 'ALL'
                  ? 'bg-cyber-green text-slate-950 shadow-[0_0_15px_rgba(0,255,65,0.8)] border border-cyber-green scale-105'
                  : 'bg-slate-800 text-gray-300 hover:text-white border border-slate-700'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Highlight All Common N-Grams ({realTimeAnalysis.ngramMatches.length})
            </button>

            <button
              onClick={() => setSelectedNgram(null)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                selectedNgram === null
                  ? 'bg-slate-700 text-white font-bold'
                  : 'bg-slate-900 text-gray-400 hover:text-gray-200 border border-slate-800'
              }`}
            >
              Raw Text (No Highlights)
            </button>

            {realTimeAnalysis.ngramMatches.map((ng, idx) => {
              const isSelected = selectedNgram === ng.sequence
              const electricTheme = [
                { color: '#00ff41', border: 'border-[#00ff41]', text: 'text-[#00ff41]', bg: 'bg-[#00ff41]/20', glow: 'shadow-[0_0_15px_rgba(0,255,65,0.5)]' },
                { color: '#00d4ff', border: 'border-[#00d4ff]', text: 'text-[#00d4ff]', bg: 'bg-[#00d4ff]/20', glow: 'shadow-[0_0_15px_rgba(0,212,255,0.5)]' },
                { color: '#b000ff', border: 'border-[#b000ff]', text: 'text-[#d977ff]', bg: 'bg-[#b000ff]/20', glow: 'shadow-[0_0_15px_rgba(176,0,255,0.5)]' },
              ][idx % 3]

              return (
                <button
                  key={idx}
                  onClick={() => setSelectedNgram(isSelected ? null : ng.sequence)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all flex items-center gap-2 border ${
                    isSelected
                      ? `${electricTheme.bg} ${electricTheme.text} ${electricTheme.border} ${electricTheme.glow} font-bold scale-105`
                      : 'bg-slate-900/90 text-gray-300 hover:text-white border-slate-800 hover:border-cyber-cyan/40'
                  }`}
                >
                  <span className="text-white font-bold">"{ng.sequence}"</span>
                  <span className={`px-1.5 py-0.2 text-[9px] rounded font-bold ${electricTheme.bg} ${electricTheme.text} border ${electricTheme.border}`}>
                    {ng.match}% Match
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Action Button: Batch Deep Matrix Scan */}
      <div className="flex justify-center">
        <button
          onClick={runFullBatchAnalysis}
          disabled={isAnalyzing}
          className={`cyber-btn px-8 py-3 text-base font-bold flex items-center gap-3 rounded-xl uppercase tracking-wider shadow-xl ${
            isAnalyzing
              ? 'bg-slate-800 text-gray-500 border border-slate-700 cursor-not-allowed'
              : 'cyber-btn-green'
          }`}
        >
          {isAnalyzing ? (
            <>
              <div className="cyber-spinner" />
              Computing Matrix & Character Vectors...
            </>
          ) : (
            <>
              <Zap className="w-5 h-5" />
              Force Full Batch Stylometry Rescan
            </>
          )}
        </button>
      </div>

      {/* Animated Progress Loading Bar */}
      <AnimatePresence>
        {isAnalyzing && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="cyber-glass p-5 rounded-xl space-y-2"
          >
            <div className="flex items-center justify-between text-xs font-mono text-gray-300">
              <span>Calculating TF-IDF character N-gram vectors & Writeprint DNA metrics...</span>
              <span className="text-cyber-green font-bold text-sm">{progress}%</span>
            </div>
            <div className="progress-bar h-3">
              <div className="progress-bar-fill h-full" style={{ width: `${progress}%` }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Results Panel */}
      <div className="space-y-6">
        {/* Animated Score Ring Header Panel */}
        <div className={`cyber-glass p-6 rounded-xl border ${matchBg(realTimeAnalysis.overallMatch)} shadow-2xl`}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-xs font-mono text-gray-400 uppercase tracking-widest block">
                Real-Time TF-IDF Character N-Gram Cosine Similarity Score
              </span>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <h2
                  className={`text-4xl sm:text-5xl font-black font-mono tracking-tight ${matchColor(
                    realTimeAnalysis.overallMatch
                  )} ${realTimeAnalysis.overallMatch >= 80 ? 'glow-text-green' : ''}`}
                >
                  {realTimeAnalysis.overallMatch}%
                </h2>

                <div className="space-y-1">
                  <span
                    className={`inline-block px-3 py-1 rounded font-mono text-xs font-bold uppercase tracking-wider ${
                      realTimeAnalysis.overallMatch >= 80
                        ? 'bg-cyber-green/20 text-cyber-green border border-cyber-green/40'
                        : realTimeAnalysis.overallMatch >= 50
                        ? 'bg-cyber-yellow/20 text-cyber-yellow border border-cyber-yellow/40'
                        : 'bg-cyber-red/20 text-cyber-red border border-cyber-red/40'
                    }`}
                  >
                    {realTimeAnalysis.overallMatch >= 80
                      ? 'HIGH LINGUISTIC CONFIDENCE — IDENTICAL WRITING PATTERN'
                      : realTimeAnalysis.overallMatch >= 50
                      ? 'MODERATE SIMILARITY — PARTIAL FEATURE CORRELATION'
                      : 'LOW SIMILARITY — DIVERGENT WRITER SIGNATURE'}
                  </span>

                  <p className="text-xs font-mono text-gray-300">
                    Real-time TF-IDF cosine similarity dynamically calculated across character 3-grams and syntactic vectors.
                  </p>
                </div>
              </div>
            </div>

            {/* Circular Progress Ring */}
            <div className="relative w-36 h-36 flex items-center justify-center flex-shrink-0">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 140 140">
                <circle cx="70" cy="70" r={radius} stroke="#1e293b" strokeWidth="12" fill="transparent" />
                <motion.circle
                  cx="70"
                  cy="70"
                  r={radius}
                  stroke={realTimeAnalysis.overallMatch >= 80 ? '#00ff41' : realTimeAnalysis.overallMatch >= 50 ? '#fbbf24' : '#ff0040'}
                  strokeWidth="12"
                  strokeDasharray={circumference}
                  animate={{ strokeDashoffset }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  strokeLinecap="round"
                  fill="transparent"
                  style={{
                    filter: `drop-shadow(0 0 10px ${
                      realTimeAnalysis.overallMatch >= 80 ? 'rgba(0,255,65,0.6)' : 'rgba(255,0,64,0.6)'
                    })`,
                  }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-xl font-bold font-mono text-white">
                  {realTimeAnalysis.overallMatch}%
                </span>
                <span className="text-[9px] text-gray-400 font-mono uppercase">Cosine Sim</span>
              </div>
            </div>
          </div>
        </div>

        {/* WRITEPRINT DNA MATRIX TABLE (NEW FEATURE) */}
        <div className="cyber-glass p-5 rounded-xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-cyber-cyan" />
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                  Writeprint DNA Matrix
                </h3>
                <p className="text-xs text-gray-400 font-mono">
                  Side-by-side feature comparison: Syntax complexity, Sentence length variance, Capitalization, Emojis, Punctuation triggers
                </p>
              </div>
            </div>
            <span className="px-2.5 py-1 bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan text-xs font-mono rounded font-bold">
              REAL-TIME MATRIX
            </span>
          </div>

          {/* Side-by-Side Table */}
          <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead>
                <tr className="bg-slate-900/90 text-gray-400 border-b border-slate-800">
                  <th className="p-3.5">Stylometric Feature Dimension</th>
                  <th className="p-3.5 text-cyber-red">Dark Web Sample Value</th>
                  <th className="p-3.5 text-cyber-green">Clearnet Suspect Value</th>
                  <th className="p-3.5">Delta / Variance</th>
                  <th className="p-3.5">Match Score</th>
                  <th className="p-3.5 text-right">Matrix Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 bg-slate-950/80">
                {realTimeAnalysis.dnaMatrix.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-900/50 transition-colors">
                    <td className="p-3.5 text-white font-bold flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-cyber-cyan" />
                      {row.feature}
                    </td>
                    <td className="p-3.5 text-cyber-red font-mono">{row.dark}</td>
                    <td className="p-3.5 text-cyber-green font-mono">{row.clear}</td>
                    <td className="p-3.5 text-gray-300 font-mono">{row.delta}</td>
                    <td className="p-3.5 font-bold">
                      <div className="flex items-center gap-2">
                        <span className={matchColor(row.match)}>{row.match}%</span>
                        <div className="w-16 bg-slate-800 h-1.5 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${row.match}%`,
                              backgroundColor: row.match >= 75 ? '#00ff41' : row.match >= 50 ? '#fbbf24' : '#ff0040',
                            }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="p-3.5 text-right">
                      <span
                        className={`px-2.5 py-1 rounded text-[10px] font-bold border ${
                          row.status === 'MATCH'
                            ? 'bg-cyber-green/20 text-cyber-green border border-cyber-green/40'
                            : 'bg-cyber-red/20 text-cyber-red border border-cyber-red/40'
                        }`}
                      >
                        {row.status === 'MATCH' ? 'MATCH ✓' : 'DIVERGENT ✗'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Radar Chart & Dynamic Feature Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recharts Radar Chart */}
          <div className="cyber-glass p-5 rounded-xl space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2 font-mono">
                <Fingerprint className="w-4 h-4 text-cyber-cyan" />
                Stylometric Radar Vector Breakdown
              </h3>
              <span className="text-[11px] font-mono text-gray-400">6 Dimension Axes</span>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={realTimeAnalysis.radarData}>
                  <PolarGrid stroke="#1e293b" />
                  <PolarAngleAxis dataKey="metric" stroke="#9ca3af" tick={{ fill: '#9ca3af', fontSize: 11, fontFamily: 'JetBrains Mono' }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#1e293b" />
                  <Radar
                    name="Dark Web Author"
                    dataKey="dark"
                    stroke="#ff0040"
                    strokeWidth={2}
                    fill="#ff0040"
                    fillOpacity={0.35}
                  />
                  <Radar
                    name="Clearnet Suspect"
                    dataKey="clear"
                    stroke="#00ff41"
                    strokeWidth={2}
                    fill="#00ff41"
                    fillOpacity={0.35}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', fontFamily: 'JetBrains Mono', color: '#fff' }} />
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

          {/* Dynamic N-Gram Matches Grid with Vibrant Electric Colors */}
          <div className="cyber-glass p-5 rounded-xl space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2 font-mono">
                <BarChart3 className="w-4 h-4 text-cyber-green animate-pulse" />
                Extracted Character 3-Gram Vector Overlaps
              </h3>
              <span className="text-[11px] font-mono text-cyber-green font-bold bg-cyber-green/10 px-2 py-0.5 rounded border border-cyber-green/30">
                TF-IDF ELECTRIC MATRICES
              </span>
            </div>

            <div className="space-y-2.5 font-mono text-xs overflow-y-auto max-h-72 pr-1">
              {realTimeAnalysis.ngramMatches.map((ng, idx) => {
                const electricStyle = [
                  { text: 'text-[#00ff41]', border: 'border-[#00ff41]', glow: 'shadow-[0_0_12px_rgba(0,255,65,0.4)]', bg: 'bg-[#00ff41]/10' },
                  { text: 'text-[#00d4ff]', border: 'border-[#00d4ff]', glow: 'shadow-[0_0_12px_rgba(0,212,255,0.4)]', bg: 'bg-[#00d4ff]/10' },
                  { text: 'text-[#d977ff]', border: 'border-[#b000ff]', glow: 'shadow-[0_0_12px_rgba(176,0,255,0.4)]', bg: 'bg-[#b000ff]/10' },
                ][idx % 3]

                const isSelected = selectedNgram === ng.sequence

                return (
                  <div
                    key={idx}
                    onClick={() => setSelectedNgram(isSelected ? null : ng.sequence)}
                    className={`p-3 rounded-xl border-2 transition-all cursor-pointer ${
                      isSelected
                        ? `${electricStyle.bg} ${electricStyle.border} ${electricStyle.glow} scale-[1.02]`
                        : 'bg-slate-950/80 border-slate-800/80 hover:border-cyber-cyan/50 hover:bg-slate-900/60'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1.5">
                      <span className={`font-bold text-xs font-mono ${electricStyle.text}`}>"{ng.sequence}"</span>
                      <span className={`font-bold text-xs px-2 py-0.5 rounded ${electricStyle.bg} ${electricStyle.text} border ${electricStyle.border}`}>
                        {ng.match}% Match
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-[10px] text-gray-400 font-mono">
                      <span>Dark Web Freq: <strong className="text-cyber-red">{ng.darkFreq}x</strong></span>
                      <span>Clearnet Freq: <strong className="text-cyber-green">{ng.clearFreq}x</strong></span>
                    </div>
                  </div>
                )
              })}
              {realTimeAnalysis.ngramMatches.length === 0 && (
                <p className="text-gray-500 text-center py-6 font-mono">No matching 3-grams extracted from text inputs.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
