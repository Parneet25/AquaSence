'use client';

import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { AlertTriangle, ArrowLeft } from 'lucide-react';

export default function TermsPage() {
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold uppercase tracking-wider mb-2">
              <AlertTriangle className="w-3.5 h-3.5" />
              Safety & Regulatory Terms
            </div>
            <h1 className="text-3xl font-black text-ocean-900 tracking-tight">
              Terms & Conditions of Service
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Effective Date: November 2026
            </p>
          </div>

          <section className="space-y-3 text-sm text-slate-600 leading-relaxed">
            <h2 className="text-lg font-bold text-ocean-900">1. Supplementary Safety Device Notice</h2>
            <p className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 font-medium">
              AquaSence is a supplementary aquatic awareness platform and prototype ecosystem. It is <strong>not</strong> a certified replacement for competent human lifeguards, buddy supervision, adult supervision, or official Personal Flotation Devices (PFD/Lifejackets).
            </p>
          </section>

          <section className="space-y-3 text-sm text-slate-600 leading-relaxed">
            <h2 className="text-lg font-bold text-ocean-900">2. Underwater RF Constraints</h2>
            <p>
              Users acknowledge that radio frequencies (Bluetooth, Wi-Fi, Cellular) experience severe natural physical attenuation in water. Wireless telemetry and automated alerts function when the swimmer surfaces or is in proximity to poolside gateways. The deployable emergency flotation module operates via an independent mechanical trigger.
            </p>
          </section>

          <section className="space-y-3 text-sm text-slate-600 leading-relaxed">
            <h2 className="text-lg font-bold text-ocean-900">3. Demonstration & Simulated Telemetry</h2>
            <p>
              In Demonstration Mode, displayed biometric signals and emergency notifications are computer-generated simulations for evaluation and testing purposes and do not represent physical medical diagnoses.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
