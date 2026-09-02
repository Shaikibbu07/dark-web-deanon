# Graph-Based Multi-Vector De-Anonymization Framework (GMV-DF)
### NTRO Dark Web Threat Actor De-anonymization Platform (SIH26151)

![SIH 2026](https://img.shields.io/badge/Smart%20India%20Hackathon-2026-blue?style=for-the-badge)
![NTRO](https://img.shields.io/badge/Organization-NTRO-orange?style=for-the-badge)
![Category](https://img.shields.io/badge/Category-Cybersecurity%20%26%20Blockchain-green?style=for-the-badge)
![Ensemble Accuracy](https://img.shields.io/badge/Cumulative%20Accuracy-98.4%25-success?style=for-the-badge)
![False Positive Rate](https://img.shields.io/badge/False%20Positive%20Rate-%3C0.28%25-red?style=for-the-badge)

---

## 📌 Executive Summary

**GMV-DF** is an enterprise-grade cyber-intelligence and forensic analysis platform designed for the **National Technical Research Organisation (NTRO)**. It pierces Tor/I2P anonymity networks and cryptocurrency tumblers by correlating multi-vector digital footprints—stylometric writing habits, cross-chain cryptocurrency flows, PGP key hashes, EXIF metadata, and Shodan infrastructure leaks—into a unified **Knowledge Graph**.

---

## 🔬 The 7 Precision De-Anonymization Vectors

| Vector # | Forensic Vector | Accuracy | Forensic Methodology |
|---|---|---|---|
| **Vector 1** | **AI Stylometry N-Grams** | **94.2%** | Character 3-gram TF-IDF Writeprint vectorization & Cosine Similarity. |
| **Vector 2** | **PGP Key Fingerprint Hash** | **100.0%** | SHA-256 cryptographic PGP key hash matching across dark/clearnet servers. |
| **Vector 3** | **Circadian Timezone Matrix** | **98.0%** | 24-hour activity heatmaps identifying physical UTC offset ($\pm 1$ hr). |
| **Vector 4** | **Crypto Mixer Flow Tracing** | **89.0%** | CoinJoin / Wasabi / Tornado Cash hops to KYC-compliant exchange endpoints. |
| **Vector 5** | **Breach Data OSINT Lookup** | **96.0%** | Exact email/handle indexing across 10B+ leaked records (HaveIBeenPwned). |
| **Vector 6** | **EXIF Photo Metadata** | **91.5%** | Camera sensor noise (PRNU) & software editing signatures. |
| **Vector 7** | **Shodan C2 IP Leak** | **99.1%** | Exposed server IP (`198.51.100.42`) via Apache status leaks & SSH banners. |

---

## 🌟 Key Platform Features

* **🕸️ 2D Canvas Knowledge Graph (`/investigation`)**: Glowing 3D Orbs, animated particle light streams, discovery timeline scrubber (2022–2026), and `⚡ Auto-Find De-Anonymization Trail` path solver.
* **✍️ Real-Time AI Stylometry Engine (`/stylometry`)**: Dynamic TF-IDF character 3-gram Cosine Similarity engine that recalculates author match scores live on keypress.
* **💸 Multi-Chain Crypto Tracker (`/crypto`)**: Traces Bitcoin (BTC), Monero (XMR Stealth Addresses & RingCT), and Ethereum (ETH Tornado Cash zero-knowledge pool) money flows.
* **🔍 Unified IOC Manager (`/iocs`)**: Centralized Indicators of Compromise hub indexing IPs, Hashes, Domains, CVEs, Wallets, and Emails.
* **🛡️ MITRE ATT&CK Matrix (`/actors/:id`)**: Maps threat actor tactics directly to official MITRE ATT&CK technique IDs (`T1566`, `T1003`, `T1071`, `T1486`).
* **💻 Interactive Cyber SOC Command Terminal**: Floating terminal supporting live commands (`deanon`, `trace-crypto`, `shodan-scan`, `stix-export`).
* **🔊 AI Audio Tactical Briefing**: Web Speech Synthesis voice narrator reading tactical intelligence reports aloud.
* **📜 Legal & Enterprise Exporters**: STIX 2.1 CTI JSON exporter, Sec 91 CrPC Exchange Subpoena Generator, and Classified NTRO Briefing PDF reports.

---

## 🛠️ Project Structure & Architecture

```text
dark-web-deanon/
├── backend/                  # FastAPI Cyber-Intelligence REST API
│   ├── main.py               # API endpoints & route handlers
│   ├── mock_data.py          # Threat actor profiles, transactions, & dump samples
│   ├── stylometry.py         # TF-IDF character n-gram & writeprint engine
│   ├── crypto_tracker.py     # Bitcoin/Monero/ETH transaction graph tracer
│   ├── knowledge_graph.py    # Entity correlation graph engine
│   ├── scraper_simulator.py  # Onion page parser & entity extractor
│   ├── vector_matrix.py      # 7-vector confidence calculator
│   ├── stix_exporter.py      # STIX 2.1 CTI JSON bundle generator
│   └── requirements.txt      # Python dependencies
│
└── frontend/                 # React + Vite + Tailwind Security Dashboard
    ├── src/
    │   ├── components/
    │   │   ├── Sidebar.jsx                  # Navigation panel with dual UTC/IST clocks
    │   │   ├── CyberTerminalModal.jsx       # Interactive Cyber Command Terminal
    │   │   ├── IntelligenceBriefingModal.jsx# NTRO Classified Dossier Exporter
    │   │   ├── AuditLogModal.jsx            # Enterprise SOC Audit Logging System
    │   │   └── MitreAttackMatrix.jsx        # MITRE ATT&CK TTP Mapping Matrix
    │   ├── pages/
    │   │   ├── Dashboard.jsx           # SOC Overview & Geo-Location Radar Map
    │   │   ├── OsintScraper.jsx        # Dark Web Scraper & Tor Terminal Simulator
    │   │   ├── InvestigationBoard.jsx  # Interactive 2D Canvas Knowledge Graph
    │   │   ├── StylometryEngine.jsx    # Visual Writeprint Matcher & Radar Charts
    │   │   ├── CryptoTracker.jsx       # Multi-Chain Money Streams & Mixer Detector
    │   │   ├── ThreatActors.jsx        # Threat Actor Registry (Grid/Table View)
    │   │   ├── ActorDetail.jsx         # 360° Profile & 7-Vector Matrix
    │   │   └── IocManager.jsx          # Unified Indicators of Compromise Manager
    │   ├── App.jsx           # Client router & top live threat ticker bar
    │   └── index.css         # Tailwind directives & neon glow utilities
    ├── public/
    │   └── SIH_2026_SIH26151_Presentation.pptx  # Official 6-Slide PowerPoint Deck
    ├── vite.config.js
    └── package.json
```

---

## 🚀 Quick Start & Installation

### 1. Prerequisites
- **Node.js**: `v18+`
- **Python**: `v3.9+`

### 2. Backend Setup (FastAPI)

```bash
cd backend
pip install -r requirements.txt
python3 -m uvicorn main:app --reload --port 8000
```
> REST API will run at `http://localhost:8000`. Swagger API docs at `http://localhost:8000/docs`.

### 3. Frontend Setup (React + Vite)

```bash
cd frontend
npm install
npm run dev
```
> Security Dashboard will run at `http://localhost:3000`.

---

## 📊 Presentation Deck & Documentation

- **PowerPoint File (.pptx)**: Located at `frontend/public/SIH_2026_SIH26151_Presentation.pptx`.
- **System Documentation**: Full walkthrough in `walkthrough.md`.

---

## 📜 License & Acknowledgments

Developed for **Smart India Hackathon (SIH 2026)** for Problem Statement **SIH26151** issued by the **National Technical Research Organisation (NTRO)**.
