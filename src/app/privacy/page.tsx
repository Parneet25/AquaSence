'use client';

import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ShieldCheck, ArrowLeft, Lock } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-xs font-bold text-aquatic hover:underline mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 text-cyan-800 text-xs font-bold uppercase tracking-wider mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              Privacy & Biometric Governance
            </div>
            <h1 className="text-3xl font-black text-ocean-900 tracking-tight">
              AquaSence Privacy Policy
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Last Updated: November 2026 • Compliant with GDPR / CCPA & Health IoT Standards
            </p>
          </div>

          <section className="space-y-3 text-sm text-slate-600 leading-relaxed">
            <h2 className="text-lg font-bold text-ocean-900">1. Information We Collect</h2>
            <p>
              AquaSence collects personal identity data (name, email) and physiological telemetry (continuous heart rate, blood oxygen saturation SpO2, hydrostatic depth, and motion activity) solely to provide swimming safety monitoring and emergency escalation.
            </p>
          </section>

          <section className="space-y-3 text-sm text-slate-600 leading-relaxed">
            <h2 className="text-lg font-bold text-ocean-900">2. Emergency Contact Transmission</h2>
            <p>
              During detected critical incidents (e.g. severe tachycardia, prolonged underwater cessation, or manual SOS deployment), telemetry markers including depth, heart rate, and time of distress are relayed to your designated emergency contacts via SMS and in-app alerts.
            </p>
          </section>

          <section className="space-y-3 text-sm text-slate-600 leading-relaxed">
            <h2 className="text-lg font-bold text-ocean-900">3. Data Ownership & Deletion Rights</h2>
            <p>
              You maintain full ownership of your biometric history. You may export your entire telemetry archive as a JSON file or execute an immediate account purge directly within the <Link href="/settings" className="text-aquatic underline font-semibold">Settings Portal</Link>.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
