# AquaSence - Smart Swimming Safety Band & Connected Ecosystem

> **Tagline:** "Dive In. Stay Safe."

AquaSence is an intelligent swimming safety platform that pairs a waterproof biometric wearable band/ring and deployable inflatable flotation pack with real-time web telemetry and emergency notification escalation.
Link for the website : https://parneet25.github.io/AquaSence/

---

## 🌊 Key Features
- **Biometric Vitals Telemetry**: Continuous Heart Rate (BPM), Blood Oxygen Saturation (SpO2), Water Depth (m), and Core Temperature.
- **Autonomous Emergency Flotation Module**: Manual mechanical trigger deploys instant buoyancy airbag without relying on underwater radio or web links.
- **Zero-Touch QR Device Pairing**: Single-use 128-bit cryptographic pairing handshake via mobile or desktop camera scanning.
- **Multi-Level Emergency Detection Engine**:
  - Level 1: Warning with customizable false-alarm cancellation countdown.
  - Level 2: High Risk.
  - Level 3: Critical Distress (immediate SMS & contact alert dispatch).
- **Swimming Analytics & Session Export**: Session replay with Recharts and CSV export.
- **Fleet Administration Portal**: Factory provisioning, batch QR generation, and hardware fleet inventory.
- **Realistic Built-in Telemetry Simulator**: Full interactive test harness without physical hardware requirements.

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- Node.js 18+ (tested on Node.js v26 LTS)
- npm or pnpm

### 2. Installation
```bash
cd scratch/aquasence
npm install
```

### 3. Running the Development Server
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

---

## 🗄️ Database Setup (Supabase & PostgreSQL)
Database migrations with full Row Level Security (RLS) policies are provided at:
`supabase/migrations/01_init_schema.sql`

To deploy to your Supabase instance:
1. Copy contents of `01_init_schema.sql` into the Supabase SQL Editor.
2. Add your `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to `.env.local`.
*(Note: If Supabase credentials are not provided, the platform automatically runs in resilient in-memory local demo mode).*

---

## 🛡️ Safety & Disclaimer
AquaSence is a supplementary safety platform prototype. It is NOT a replacement for qualified lifeguards, buddy supervision, or certified personal flotation devices (PFD/Lifejackets).
