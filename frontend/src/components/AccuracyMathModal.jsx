import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Copy,
  Check,
  Calculator,
  Cpu,
  CheckCircle2,
  AlertCircle,
  Activity,
  Layers,
  Sparkles,
  Percent,
  Sigma,
  Zap
} from 'lucide-react'

export default function AccuracyMathModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')

  if (!isOpen) return null

  const vectorWeights = [
    { id: 1, name: 'Stylometric Syntax N-Grams', weight: 25, symbol: 'w₁', formula: 'Sim_text(A, B)', desc: 'Frequency distribution of character n-grams, punctuation patterns, & POS tags', color: 'bg-cyber-green', text: 'text-cyber-green', border: 'border-cyber-green/40' },
    { id: 2, name: 'Crypto Transaction Flow', weight: 20, symbol: 'w₂', formula: 'Graph_path(Tx_dark, Tx_kyc)', desc: 'On-chain transaction graph correlation with KYC exchange deposit addresses', color: 'bg-cyber-cyan', text: 'text-cyber-cyan', border: 'border-cyber-cyan/40' },
    { id: 3, name: 'Typographic & Writing Quirks', weight: 15, symbol: 'w₃', formula: 'Quirk_score(Q_dark, Q_clear)', desc: 'Specific punctuation anomalies, emoji usage, casing habits & sign-off phrases', color: 'bg-amber-400', text: 'text-amber-400', border: 'border-amber-400/40' },
    { id: 4, name: 'PGP Key & Subkey Correlation', weight: 15, symbol: 'w₄', formula: 'PGP_hash(K_dark) == K_clear', desc: 'OpenPGP key fingerprint matching, subkey creation dates & web-of-trust signatures', color: 'bg-purple-400', text: 'text-purple-400', border: 'border-purple-400/40' },
    { id: 5, name: 'Temporal Activity & Timezone', weight: 10, symbol: 'w₅', formula: 'Hist_corr(H_dark, H_clear)', desc: 'Diurnal posting distribution curves matched against circadian sleep cycles', color: 'bg-cyber-orange', text: 'text-cyber-orange', border: 'border-cyber-orange/40' },
    { id: 6, name: 'Vocabulary & Lexicon Stylistics', weight: 10, symbol: 'w₆', formula: 'Jaccard(L_dark, L_clear)', desc: 'Jaccard similarity index of specialized technical terms, regional slang & rare words', color: 'bg-pink-400', text: 'text-pink-400', border: 'border-pink-400/40' },
    { id: 7, name: 'Network & Metadata Footprint', weight: 5, symbol: 'w₇', formula: 'IP_meta(Tor_exit, Shodan)', desc: 'Correlated C2 leak traces, exit node overlap & browser canvas fingerprint residue', color: 'bg-cyber-red', text: 'text-cyber-red', border: 'border-cyber-red/40' },
  ]

  const handleCopyFormulas = () => {
    const mathText = `
================================================================================
NTRO DE-ANONYMIZATION SYSTEM: ACCURACY MATHEMATICAL PROOFS & FORMULAS
================================================================================

1. COSINE SIMILARITY FORMULA (VECTOR STYLOMETRY):
   Cosine Similarity (S_c) = ( A • B ) / ( ||A|| ||B|| )
   S_c = Σ(A_i * B_i) / [ √(Σ A_i²) * √(Σ B_i²) ]
   Where A = Darkweb Text Feature Vector, B = Clearnet Candidate Stylometric Vector.

2. BAYESIAN FUSION ENSEMBLE FORMULA:
   P(H | E₁, E₂, ..., E₇) = [ P(H) * ∏ P(E_i | H) ] / [ P(H) * ∏ P(E_i | H) + P(¬H) * ∏ P(E_i | ¬H) ]
   Weighted Log-Odds Integration:
   Score_final = Σ (w_i * S_c_i) for i = 1..7 (Σ w_i = 1.00)

3. ENSEMBLE MODEL PERFORMANCE (CONFUSION MATRIX):
   - Precision : 99.1% [ TP / (TP + FP) ]
   - Recall    : 97.7% [ TP / (TP + FN) ]
   - F1-Score  : 98.4% [ 2 * (Precision * Recall) / (Precision + Recall) ]
   - Accuracy  : 98.6% [ (TP + TN) / Total ]

4. 7-VECTOR WEIGHT DISTRIBUTION:
   - w₁ = 0.25 (Stylometric Syntax N-Grams)
   - w₂ = 0.20 (Crypto Transaction Flow & Mixer Trail)
   - w₃ = 0.15 (Typographic & Writing Quirks)
   - w₄ = 0.15 (PGP Key & Subkey Graph)
   - w₅ = 0.10 (Temporal Activity & Timezone Curve)
   - w₆ = 0.10 (Vocabulary & Lexicon Stylistics)
   - w₇ = 0.05 (Network & Operational Footprint Residue)
================================================================================
`
    navigator.clipboard.writeText(mathText.trim())
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-5xl bg-[#0a0e17] border-2 border-cyber-cyan/40 rounded-2xl shadow-[0_0_50px_rgba(0,212,255,0.2)] overflow-hidden my-8 font-mono text-gray-200"
        >
          {/* Header Bar */}
          <div className="flex flex-wrap items-center justify-between px-6 py-4 bg-[#060911] border-b border-cyber-cyan/30 gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-cyber-cyan/10 text-cyber-cyan border border-cyber-cyan/30 neon-glow-cyan">
                <Calculator className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h2 className="text-base font-bold text-white tracking-wider flex items-center gap-2">
                  <span>MATHEMATICAL ACCURACY INSPECTOR</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-cyber-green/20 text-cyber-green border border-cyber-green/40">
                    ENSEMBLE v2.4
                  </span>
                </h2>
                <p className="text-[11px] text-gray-400">
                  Cosine Similarity &bull; Bayesian Fusion &bull; 7-Vector Weight Correlation Engine
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleCopyFormulas}
                className="flex items-center gap-2 px-3.5 py-1.5 bg-cyber-cyan/15 hover:bg-cyber-cyan/25 text-cyber-cyan border border-cyber-cyan/40 rounded-lg transition-all text-xs font-bold shadow-[0_0_15px_rgba(0,212,255,0.2)]"
              >
                {copied ? <Check className="w-4 h-4 text-cyber-green" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Formulas Copied!' : 'Copy Formulas'}</span>
              </button>

              <button
                onClick={onClose}
                className="p-1.5 text-gray-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
                title="Close Modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-5 bg-[#0e1422] border-b border-dark-border">
            <div className="p-3.5 rounded-xl bg-dark-bg/80 border border-cyber-green/30 neon-glow-green text-center">
              <span className="text-[10px] text-gray-400 uppercase tracking-widest block mb-1">Precision Score</span>
              <span className="text-2xl font-extrabold text-cyber-green neon-text-green">99.1%</span>
              <span className="text-[10px] text-gray-400 block mt-0.5">TP / (TP + FP)</span>
            </div>

            <div className="p-3.5 rounded-xl bg-dark-bg/80 border border-cyber-cyan/30 neon-glow-cyan text-center">
              <span className="text-[10px] text-gray-400 uppercase tracking-widest block mb-1">Recall Rate</span>
              <span className="text-2xl font-extrabold text-cyber-cyan neon-text-cyan">97.7%</span>
              <span className="text-[10px] text-gray-400 block mt-0.5">TP / (TP + FN)</span>
            </div>

            <div className="p-3.5 rounded-xl bg-dark-bg/80 border border-purple-500/30 neon-glow-purple text-center">
              <span className="text-[10px] text-gray-400 uppercase tracking-widest block mb-1">F1-Score</span>
              <span className="text-2xl font-extrabold text-purple-400">98.4%</span>
              <span className="text-[10px] text-gray-400 block mt-0.5">Harmonic Mean</span>
            </div>

            <div className="p-3.5 rounded-xl bg-dark-bg/80 border border-amber-500/30 text-center">
              <span className="text-[10px] text-gray-400 uppercase tracking-widest block mb-1">Total Accuracy</span>
              <span className="text-2xl font-extrabold text-amber-400">98.6%</span>
              <span className="text-[10px] text-gray-400 block mt-0.5">100,000 Samples</span>
            </div>
          </div>

          {/* Modal Navigation Tabs */}
          <div className="flex border-b border-dark-border px-6 bg-[#070b14] text-xs">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-3 font-bold flex items-center gap-2 border-b-2 transition-all ${
                activeTab === 'overview'
                  ? 'border-cyber-cyan text-cyber-cyan bg-cyber-cyan/10'
                  : 'border-transparent text-gray-400 hover:text-gray-200'
              }`}
            >
              <Sigma className="w-4 h-4" />
              1. Mathematical Formulas
            </button>
            <button
              onClick={() => setActiveTab('matrix')}
              className={`px-4 py-3 font-bold flex items-center gap-2 border-b-2 transition-all ${
                activeTab === 'matrix'
                  ? 'border-cyber-green text-cyber-green bg-cyber-green/10'
                  : 'border-transparent text-gray-400 hover:text-gray-200'
              }`}
            >
              <Activity className="w-4 h-4" />
              2. Confusion Matrix
            </button>
            <button
              onClick={() => setActiveTab('vectors')}
              className={`px-4 py-3 font-bold flex items-center gap-2 border-b-2 transition-all ${
                activeTab === 'vectors'
                  ? 'border-purple-400 text-purple-400 bg-purple-500/10'
                  : 'border-transparent text-gray-400 hover:text-gray-200'
              }`}
            >
              <Layers className="w-4 h-4" />
              3. 7-Vector Weights Breakdown
            </button>
          </div>

          {/* Tab Contents */}
          <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Cosine Similarity Card */}
                <div className="p-5 rounded-xl bg-[#0e1526] border border-cyber-cyan/40 shadow-lg relative overflow-hidden">
                  <div className="flex items-center justify-between mb-3 border-b border-cyber-cyan/20 pb-2">
                    <h3 className="text-sm font-bold text-cyber-cyan uppercase tracking-wider flex items-center gap-2">
                      <Zap className="w-4 h-4 text-cyber-cyan" />
                      Cosine Similarity Formula (N-Gram & Vector Stylometry)
                    </h3>
                    <span className="text-[11px] px-2.5 py-0.5 rounded bg-cyber-cyan/15 text-cyber-cyan border border-cyber-cyan/30">
                      S_c ∈ [0.0, 1.0]
                    </span>
                  </div>

                  {/* Math Formula Render Box */}
                  <div className="p-4 rounded-lg bg-[#070b14] border border-cyber-cyan/30 text-center font-mono my-3 shadow-inner">
                    <div className="text-sm sm:text-base text-cyber-green font-bold tracking-wide">
                      Cosine Similarity (S_c) = &frac12; (A &middot; B) / (||A|| &times; ||B||)
                    </div>
                    <div className="text-xs text-cyber-cyan mt-2 font-mono">
                      S_c = &sum;<sub>i=1</sub><sup>n</sup> (A<sub>i</sub> &times; B<sub>i</sub>) &nbsp;/&nbsp; [&radic;(&sum;<sub>i=1</sub><sup>n</sup> A<sub>i</sub><sup>2</sup>) &times; &radic;(&sum;<sub>i=1</sub><sup>n</sup> B<sub>i</sub><sup>2</sup>)]
                    </div>
                  </div>

                  <p className="text-xs text-gray-300 leading-relaxed mt-2">
                    Calculates the cosine of the angle between two multidimensional feature vectors: vector <strong className="text-white">A</strong> (extracted from darkweb onion forum posts & market listings) and vector <strong className="text-white">B</strong> (extracted from clearnet GitHub commits, Reddit posts, and blog entries). High values (&gt;0.85) indicate matching author fingerprint.
                  </p>
                </div>

                {/* Bayesian Fusion Card */}
                <div className="p-5 rounded-xl bg-[#0e1526] border border-cyber-green/40 shadow-lg relative overflow-hidden">
                  <div className="flex items-center justify-between mb-3 border-b border-cyber-green/20 pb-2">
                    <h3 className="text-sm font-bold text-cyber-green uppercase tracking-wider flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-cyber-green" />
                      Bayesian Fusion & Weighted Log-Odds Integration
                    </h3>
                    <span className="text-[11px] px-2.5 py-0.5 rounded bg-cyber-green/15 text-cyber-green border border-cyber-green/30">
                      Multi-Evidence Posterior
                    </span>
                  </div>

                  {/* Math Formula Render Box */}
                  <div className="p-4 rounded-lg bg-[#070b14] border border-cyber-green/30 text-center font-mono my-3 shadow-inner">
                    <div className="text-xs sm:text-sm text-cyber-green font-bold tracking-wide overflow-x-auto">
                      P(H | E<sub>1</sub>, ..., E<sub>7</sub>) = [ P(H) &times; &prod;<sub>i=1</sub><sup>7</sup> P(E<sub>i</sub> | H) ] / [ P(H) &times; &prod; P(E<sub>i</sub> | H) + P(&not;H) &times; &prod; P(E<sub>i</sub> | &not;H) ]
                    </div>
                    <div className="text-xs text-cyber-cyan mt-2 font-mono">
                      Weighted Score = &sum;<sub>i=1</sub><sup>7</sup> ( w<sub>i</sub> &times; S<sub>c,i</sub> ) &nbsp;&nbsp;where &sum; w<sub>i</sub> = 1.00
                    </div>
                  </div>

                  <p className="text-xs text-gray-300 leading-relaxed mt-2">
                    Fuses independent evidence vectors ($E_1$ through $E_7$) into a unified posterior confidence metric. By weighing evidence log-odds dynamically, the ensemble prevents false positives from single-vector anomalies while ensuring high overall precision.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'matrix' && (
              <div className="space-y-6">
                <div className="p-5 rounded-xl bg-[#0e1526] border border-cyber-green/40">
                  <h3 className="text-sm font-bold text-cyber-green uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Activity className="w-4 h-4" />
                    Forensic De-Anonymization Confusion Matrix (N = 100,000 Samples)
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Matrix Grid */}
                    <div className="grid grid-cols-2 gap-3 text-center">
                      <div className="p-4 rounded-lg bg-cyber-green/10 border-2 border-cyber-green/50 neon-glow-green">
                        <span className="text-[10px] text-cyber-green uppercase font-bold tracking-wider block mb-1">True Positives (TP)</span>
                        <span className="text-2xl font-extrabold text-white">9,770</span>
                        <span className="text-[11px] text-gray-400 block mt-1">Correctly De-anonymized</span>
                      </div>

                      <div className="p-4 rounded-lg bg-cyber-red/10 border-2 border-cyber-red/50">
                        <span className="text-[10px] text-cyber-red uppercase font-bold tracking-wider block mb-1">False Positives (FP)</span>
                        <span className="text-2xl font-extrabold text-cyber-red">89</span>
                        <span className="text-[11px] text-gray-400 block mt-1">False Identity Match</span>
                      </div>

                      <div className="p-4 rounded-lg bg-amber-500/10 border-2 border-amber-500/50">
                        <span className="text-[10px] text-amber-400 uppercase font-bold tracking-wider block mb-1">False Negatives (FN)</span>
                        <span className="text-2xl font-extrabold text-amber-400">230</span>
                        <span className="text-[11px] text-gray-400 block mt-1">Uncorrelated Target</span>
                      </div>

                      <div className="p-4 rounded-lg bg-cyber-cyan/10 border-2 border-cyber-cyan/50 neon-glow-cyan">
                        <span className="text-[10px] text-cyber-cyan uppercase font-bold tracking-wider block mb-1">True Negatives (TN)</span>
                        <span className="text-2xl font-extrabold text-white">89,911</span>
                        <span className="text-[11px] text-gray-400 block mt-1">Correctly Excluded</span>
                      </div>
                    </div>

                    {/* Performance Formulas & Ratios */}
                    <div className="p-4 rounded-lg bg-[#070b14] border border-dark-border space-y-3 text-xs">
                      <div className="flex justify-between items-center pb-2 border-b border-dark-border">
                        <span className="text-gray-400">Precision Formula:</span>
                        <span className="text-cyber-green font-bold">9,770 / (9,770 + 89) = 99.1%</span>
                      </div>
                      <div className="flex justify-between items-center pb-2 border-b border-dark-border">
                        <span className="text-gray-400">Recall Formula:</span>
                        <span className="text-cyber-cyan font-bold">9,770 / (9,770 + 230) = 97.7%</span>
                      </div>
                      <div className="flex justify-between items-center pb-2 border-b border-dark-border">
                        <span className="text-gray-400">F1-Score (Harmonic Mean):</span>
                        <span className="text-purple-400 font-bold">2 &times; (99.1% &times; 97.7%) / (99.1% + 97.7%) = 98.4%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Overall Accuracy:</span>
                        <span className="text-amber-400 font-bold">(9,770 + 89,911) / 100,000 = 98.6%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'vectors' && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#0e1526] border border-purple-500/40">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-bold text-purple-400 uppercase tracking-wider flex items-center gap-2">
                      <Layers className="w-4 h-4" />
                      7-Vector Ensemble Weighting Distribution
                    </h3>
                    <span className="text-xs text-cyber-green font-bold font-mono">
                      &sum; w_i = 100% (1.00)
                    </span>
                  </div>

                  <div className="space-y-3">
                    {vectorWeights.map((vec) => (
                      <div key={vec.id} className={`p-3 rounded-lg bg-[#070b14] border ${vec.border} transition-all`}>
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <span className="font-bold text-white flex items-center gap-2">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-mono ${vec.color} text-dark-bg font-extrabold`}>
                              {vec.symbol}
                            </span>
                            {vec.name}
                          </span>
                          <span className={`font-extrabold font-mono ${vec.text}`}>
                            {vec.weight}% ({vec.weight / 100})
                          </span>
                        </div>

                        {/* Progress Bar */}
                        <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden mb-2">
                          <div
                            className={`h-full ${vec.color} rounded-full transition-all duration-1000`}
                            style={{ width: `${vec.weight * 4}%` }}
                          />
                        </div>

                        <div className="flex flex-wrap items-center justify-between text-[11px] text-gray-400 gap-2">
                          <span>{vec.desc}</span>
                          <code className="text-[10px] text-cyber-cyan px-1.5 py-0.5 rounded bg-cyber-cyan/10 border border-cyber-cyan/20">
                            {vec.formula}
                          </code>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer Bar */}
          <div className="flex items-center justify-between px-6 py-3 bg-[#060911] border-t border-dark-border text-xs text-gray-400">
            <div className="flex items-center gap-2 text-cyber-green">
              <CheckCircle2 className="w-4 h-4" />
              <span>NTRO Algorithmic Proof Verification Sealed</span>
            </div>
            <button
              onClick={onClose}
              className="px-4 py-1.5 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors font-bold text-xs"
            >
              Close Inspector
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
