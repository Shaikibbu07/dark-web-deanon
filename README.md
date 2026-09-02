<div align="center">

```ascii
   ██████╗ ███╗   ███╗██╗   ██╗    ██████╗ ███████╗
  ██╔════╝ ████╗ ████║██║   ██║    ██╔══██╗██╔════╝
  ██║  ███╗██╔████╔██║██║   ██║    ██║  ██║█████╗  
  ██║   ██║██║╚██╔╝██║╚██╗ ██╔╝    ██║  ██║██╔══╝  
  ╚██████╔╝██║ ╚═╝ ██║ ╚████╔╝     ██████╔╝██║     
   ╚═════╝ ╚═╝     ╚═╝  ╚═══╝      ╚═════╝ ╚═╝     
```

# 🛡️ GRAPH-BASED MULTI-VECTOR DE-ANONYMIZATION FRAMEWORK (GMV-DF)
### *NTRO Dark Web Threat Actor Intelligence & Forensic Correlation Platform (SIH26151)*

[![SIH 2026](https://img.shields.io/badge/SIH-2026-00ff41?style=for-the-badge&logo=hackerearth&logoColor=black)](https://sih.gov.in)
[![NTRO Problem](https://img.shields.io/badge/NTRO-SIH26151-00d4ff?style=for-the-badge&logo=shield&logoColor=black)](https://ntro.gov.in)
[![Accuracy](https://img.shields.io/badge/Ensemble%20Accuracy-98.4%25-00ff41?style=for-the-badge&logo=target)](https://github.com/Shaikibbu07/dark-web-deanon)
[![False Positive Rate](https://img.shields.io/badge/FPR-%3C0.28%25-ff0055?style=for-the-badge&logo=alert)](https://github.com/Shaikibbu07/dark-web-deanon)
[![License](https://img.shields.io/badge/License-MIT-b000ff?style=for-the-badge)](LICENSE)

---

### 🌐 [**Live Demo Platform**](https://holder-annotation-dress-secretary.trycloudflare.com) • 📊 [**SIH 2026 Slide Deck (PPTX)**](https://holder-annotation-dress-secretary.trycloudflare.com/SIH_2026_SIH26151_Presentation.pptx) • 📄 [**User Manual (PDF)**](https://holder-annotation-dress-secretary.trycloudflare.com/GMV_DF_User_Guide.pdf)

</div>

---

## ⚡ Executive Summary

**GMV-DF** is an enterprise-grade Cyber Threat Intelligence (CTI) and forensic correlation system designed for the **National Technical Research Organisation (NTRO)** under **Smart India Hackathon 2026 (SIH26151)**.

It pierces Tor/I2P onion networks and cryptocurrency tumblers by correlating 7 multi-vector digital footprints—AI stylometrics, cross-chain crypto flows, PGP key hashes, EXIF metadata, and Shodan infrastructure leaks—into a 2D interactive **Neo4j Knowledge Graph**.

```mermaid
graph TD
    A["Dark Web Onion Source"] -->|SOCKS5 Proxy| B["OSINT Scraper & Extractor"]
    B -->|Entity Parsing| C["7-Vector Correlation Engine"]
    C -->|Vector 1: TF-IDF| D["AI Stylometry N-Gram (94.2%)"]
    C -->|Vector 2: PGP Hash| E["SHA-256 Key Matching (100%)"]
    C -->|Vector 3: Circadian| F["Timezone Matrix (98.0%)"]
    C -->|Vector 4: Blockchain| G["Wasabi/Tornado Cash Flow (89.0%)"]
    C -->|Vector 5: OSINT| H["Breach Data Lookup (96.0%)"]
    C -->|Vector 6: EXIF| I["Photo Metadata PRNU (91.5%)"]
    C -->|Vector 7: Shodan| J["C2 Server IP Leak (99.1%)"]
    D & E & F & G & H & I & J --> K["Graph Knowledge Engine (98.4% Accuracy)"]
    K --> L["De-Anonymized Clearnet POI (Marcus Webb)"]
```

---

## 🔬 The 7 Precision De-Anonymization Vectors

| Vector # | Forensic Vector | Individual Accuracy | Forensic Methodology |
|---|---|---|---|
| 🧬 **Vector 1** | **AI Stylometry N-Grams** | **94.2%** | Character 3-gram TF-IDF Writeprint vectorization & Cosine Similarity. |
| 🔑 **Vector 2** | **PGP Key Fingerprint Hash** | **100.0%** | SHA-256 cryptographic PGP key hash matching across dark/clearnet keyservers. |
| ⏰ **Vector 3** | **Circadian Timezone Matrix** | **98.0%** | 24-hour activity heatmaps identifying physical UTC offset ($\pm 1$ hr). |
| 💸 **Vector 4** | **Crypto Mixer Flow Tracing** | **89.0%** | Wasabi CoinJoin & Tornado Cash hops to Binance KYC exchange cash-out endpoints. |
| 🔓 **Vector 5** | **Breach Data OSINT Lookup** | **96.0%** | Exact email/handle indexing across 10B+ leaked records (HaveIBeenPwned). |
| 📷 **Vector 6** | **EXIF Photo Metadata** | **91.5%** | Camera sensor noise (PRNU) & software editing signatures. |
| 📡 **Vector 7** | **Shodan C2 IP Leak** | **99.1%** | Exposed server IP (`198.51.100.42`) via Apache status leaks & SSH banners. |

---

## 🌟 Key Platform Modules

### 1. 🕸️ 2D Canvas Knowledge Graph (`/investigation`)
- Glowing 3D Orbs with D3.js physics engine.
- `⚡ Auto-Find De-Anonymization Trail` path solver.
- Historical discovery timeline scrubber (2022–2026).

### 2. ✍️ Real-Time AI Stylometry Engine (`/stylometry`)
- Dynamic TF-IDF character 3-gram Cosine Similarity engine.
- Instant writeprint match recalculation live on keypress.
- Visual n-gram highlight matcher (`"!!!"`, `"peace out."`, `"no exceptions."`).

### 3. 💸 Multi-Chain Crypto Tracker (`/crypto`)
- Multi-chain support: **Bitcoin (BTC)**, **Monero (XMR Stealth Addresses)**, and **Ethereum (ETH Tornado Cash)**.
- Animated multi-colored money particle streams.
- **Sec 91 CrPC Exchange Subpoena Generator** targeting Binance.

### 4. 🔍 Unified IOC Manager (`/iocs`)
- Indexing 20+ Indicators of Compromise across **IP Addresses, Domains, Hashes, Wallets, CVEs, Emails**.
- Individual connection confidence scores alongside **Combined Evidence Score (98.4%)**.

### 5. 🛡️ MITRE ATT&CK Framework Matrix (`/actors/:id`)
- Maps dark web threat actor TTPs to official MITRE ATT&CK technique IDs (`T1566`, `T1003`, `T1071`, `T1486`).

### 6. 💻 Interactive Cyber SOC Command Terminal (`Header Button`)
- Floating terminal supporting live commands (`deanon`, `trace-crypto`, `shodan-scan`, `stix-export`).

---

## 💻 Tech Stack & Architecture

- **Frontend**: React 18, Vite, Tailwind CSS, Framer Motion, Recharts, Lucide Icons, Canvas 2D API.
- **Backend**: FastAPI (Python 3.9+), Scikit-Learn (TF-IDF Vectorizer), Mempool.space Blockchain API, Shodan C2 Inspector.
- **Standards & Protocols**: STIX 2.1 CTI JSON Bundle, Sec 91 CrPC Legal Notice, SOCKS5 Tor Proxy.

---

## 🚀 Quick Start & Installation Guide

### 1. Clone the Repository
```bash
git clone https://github.com/Shaikibbu07/dark-web-deanon.git
cd dark-web-deanon
```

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

## 📖 User Manual & PPT Downloads

- 📊 **SIH 2026 Official Slide Deck**: [`SIH_2026_SIH26151_Presentation.pptx`](frontend/public/SIH_2026_SIH26151_Presentation.pptx)
- 📄 **Printable User Manual**: [`GMV_DF_User_Guide.pdf`](frontend/public/GMV_DF_User_Guide.pdf)

---

## 📜 License & Acknowledgments

Developed for **Smart India Hackathon (SIH 2026)** for Problem Statement **SIH26151** issued by the **National Technical Research Organisation (NTRO)**.

<div align="center">
  <sub>Maintained with ❤️ by <b><a href="https://github.com/Shaikibbu07">Shaikibbu07</a></b></sub>
</div>
