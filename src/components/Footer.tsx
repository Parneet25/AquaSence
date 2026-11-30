import React from 'react';
import Link from 'next/link';
import { AquaSenceLogo } from './AquaSenceLogo';
import { ShieldCheck, Heart, Mail, ExternalLink, Github, Twitter, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-ocean-950 text-slate-300 border-t border-ocean-800/80 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-12 border-b border-ocean-800">
          {/* Brand info */}
          <div className="md:col-span-2 space-y-4">
            <AquaSenceLogo variant="light" size="md" />
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              AquaSence is an intelligent swimming safety ecosystem pairing waterproof biometric wearable technology with an instant deployable emergency flotation module and connected live monitoring.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-ocean-900 border border-ocean-800 text-xs text-aquatic-light font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Safety Prototype & Demonstration Architecture</span>
            </div>
          </div>

          {/* Nav links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Platform</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/dashboard" className="hover:text-aquatic-light transition-colors">Swimmer Dashboard</Link></li>
              <li><Link href="/connect-device" className="hover:text-aquatic-light transition-colors">QR Device Pairing</Link></li>
              <li><Link href="/sessions" className="hover:text-aquatic-light transition-colors">Swimming Sessions</Link></li>
              <li><Link href="/contacts" className="hover:text-aquatic-light transition-colors">Emergency Contacts</Link></li>
              <li><Link href="/admin" className="hover:text-aquatic-light transition-colors">Device Admin Portal</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Technology</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#technology" className="hover:text-aquatic-light transition-colors">Bio-Optical Pulse Sensor</a></li>
              <li><a href="#flotation" className="hover:text-aquatic-light transition-colors">Emergency Flotation Pack</a></li>
              <li><a href="#safety" className="hover:text-aquatic-light transition-colors">Depth & Motion Telemetry</a></li>
              <li><a href="#how-it-works" className="hover:text-aquatic-light transition-colors">Hardware Architecture</a></li>
              <li><Link href="/settings" className="hover:text-aquatic-light transition-colors">Safety Rule Thresholds</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Compliance & Safety</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#safety-disclaimer" className="hover:text-aquatic-light transition-colors">Safety Disclaimer</a></li>
              <li><Link href="/privacy" className="hover:text-aquatic-light transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-aquatic-light transition-colors">Terms of Service</Link></li>
              <li><a href="#about" className="hover:text-aquatic-light transition-colors">Mission & Vision</a></li>
              <li><a href="mailto:support@aquasence.io" className="hover:text-aquatic-light transition-colors">support@aquasence.io</a></li>
            </ul>
          </div>
        </div>

        {/* Regulatory & Safety Disclaimer */}
        <div id="safety-disclaimer" className="mt-8 p-4 rounded-xl bg-ocean-900/60 border border-ocean-800 text-xs text-slate-400 leading-relaxed space-y-2">
          <p className="font-semibold text-slate-300">
            IMPORTANT PRODUCT & REGULATORY SAFETY NOTICE:
          </p>
          <p>
            AquaSence is an advanced swimming safety technology prototype and connected telemetric architecture. The web platform and connected sensors are supplementary safety aids and DO NOT replace qualified lifeguards, buddy supervision, adult oversight, or certified personal flotation devices (PFD/Lifejackets). Radio frequency signals (including Bluetooth and Wi-Fi) attenuate rapidly in water; underwater emergency deployment is engineered into independent physical hardware triggers. Displayed telemetry in demo mode represents simulated telemetry for demonstration purposes.
          </p>
        </div>

        <div className="mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} AquaSence Technologies Inc. All rights reserved. Dive In. Stay Safe.</p>
          <div className="flex items-center space-x-6">
            <span className="text-slate-400">Firmware Spec: v1.4.2-prod</span>
            <span className="text-slate-400">BLE 5.2 / Web Bluetooth Ready</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
