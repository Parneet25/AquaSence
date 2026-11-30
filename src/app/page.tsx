'use client';

import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useApp } from '@/context/AppContext';
import { 
  Heart, 
  Activity, 
  Waves, 
  ShieldCheck, 
  LifeBuoy, 
  QrCode, 
  AlertTriangle, 
  Radio, 
  CheckCircle2, 
  ArrowRight, 
  Gauge, 
  Thermometer, 
  BatteryCharging, 
  BellRing, 
  Flame,
  ChevronRight,
  Sparkles,
  Smartphone
} from 'lucide-react';

export default function HomePage() {
  const { currentTelemetry, connectedDevice, isDemoMode, triggerFlotation, triggerManualEmergency } = useApp();

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-ocean-950 via-ocean-900 to-ocean-800 text-white pt-12 pb-24 lg:pt-20 lg:pb-32">
        {/* Ambient ocean glow effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-aquatic/20 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute -bottom-20 right-10 w-[450px] h-[450px] bg-cyan-400/15 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Headline and Value Proposition */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-aquatic-light/10 border border-aquatic-light/30 text-aquatic-light text-xs font-semibold uppercase tracking-wider backdrop-blur-sm">
                <Sparkles className="w-3.5 h-3.5" />
                Next-Gen Smart Swimming Safety
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15]">
                Dive Into Every Moment. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-aquatic-light via-cyan-300 to-sky-200">
                  Stay Safe Beneath the Surface.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                Intelligent swimming safety through real-time health monitoring, underwater depth awareness, abnormal distress detection, and an integrated deployable emergency flotation module.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link
                  href="/dashboard"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-aquatic via-cyan-500 to-aquatic-light text-white font-bold text-sm shadow-xl shadow-aquatic/30 hover:shadow-cyan-400/50 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                >
                  <span>Explore Live Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/connect-device"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-ocean-800/80 hover:bg-ocean-700/80 border border-ocean-600 text-slate-200 font-semibold text-sm transition-all flex items-center justify-center gap-2"
                >
                  <QrCode className="w-4 h-4 text-cyan-400" />
                  <span>Pair Wearable Band</span>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-ocean-700/60 text-slate-300 text-xs">
                <div>
                  <p className="text-xl font-bold text-white">50m</p>
                  <p className="text-slate-400">Waterproof Rating</p>
                </div>
                <div>
                  <p className="text-xl font-bold text-aquatic-light">&lt; 3.0s</p>
                  <p className="text-slate-400">Emergency Trigger</p>
                </div>
                <div>
                  <p className="text-xl font-bold text-emerald-400">100%</p>
                  <p className="text-slate-400">Autonomous Flotation</p>
                </div>
              </div>
            </div>

            {/* Right Column: Floating Wearable Mockup & Live Telemetry HUD */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                
                {/* Visual Wearable Card Mockup */}
                <div className="relative rounded-3xl p-6 bg-gradient-to-b from-ocean-800/90 to-ocean-950/90 border border-cyan-500/30 backdrop-blur-xl shadow-2xl shadow-cyan-950">
                  {/* Decorative Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-ocean-700/80">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
                      <span className="text-xs font-semibold text-emerald-300 tracking-wide">
                        {connectedDevice?.device_name || 'AquaSence Pro Band'}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-cyan-300 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800">
                      DEMO TELEMETRY
                    </span>
                  </div>

                  {/* Device Graphic / Biometric Pulse Ring */}
                  <div className="my-6 relative flex flex-col items-center justify-center py-6">
                    <div className="w-44 h-44 rounded-full border-4 border-cyan-500/40 flex items-center justify-center relative shadow-inner shadow-cyan-500/20">
                      <div className="w-36 h-36 rounded-full border-2 border-dashed border-cyan-400/60 flex items-center justify-center animate-spin" style={{ animationDuration: '30s' }} />
                      <div className="absolute flex flex-col items-center text-center">
                        <Heart className="w-8 h-8 text-rose-500 animate-bounce mb-1" />
                        <span className="text-3xl font-black text-white">
                          {currentTelemetry?.heart_rate || 82}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">
                          BPM Pulse
                        </span>
                      </div>
                    </div>

                    {/* Integrated Emergency Flotation Tag */}
                    <div className="mt-4 px-3 py-1.5 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-semibold flex items-center gap-1.5">
                      <LifeBuoy className="w-3.5 h-3.5" />
                      <span>Inflatable Flotation Pack: Armed</span>
                    </div>
                  </div>

                  {/* Floating Telemetry Stats Grid */}
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="p-3 rounded-2xl bg-ocean-900/80 border border-ocean-700/70">
                      <div className="flex items-center gap-2 text-cyan-300 text-xs font-medium mb-1">
                        <Activity className="w-3.5 h-3.5" />
                        <span>Blood Oxygen</span>
                      </div>
                      <p className="text-2xl font-bold text-white">{currentTelemetry?.spo2 || 98.4}%</p>
                      <p className="text-[10px] text-emerald-400 font-medium mt-0.5">Optimal Range</p>
                    </div>

                    <div className="p-3 rounded-2xl bg-ocean-900/80 border border-ocean-700/70">
                      <div className="flex items-center gap-2 text-cyan-300 text-xs font-medium mb-1">
                        <Waves className="w-3.5 h-3.5" />
                        <span>Current Depth</span>
                      </div>
                      <p className="text-2xl font-bold text-white">{currentTelemetry?.water_depth || 2.4} m</p>
                      <p className="text-[10px] text-cyan-300 font-medium mt-0.5">Safe Zone (&lt; 3.5m)</p>
                    </div>

                    <div className="p-3 rounded-2xl bg-ocean-900/80 border border-ocean-700/70">
                      <div className="flex items-center gap-2 text-cyan-300 text-xs font-medium mb-1">
                        <Thermometer className="w-3.5 h-3.5" />
                        <span>Water / Body Temp</span>
                      </div>
                      <p className="text-2xl font-bold text-white">{currentTelemetry?.body_temperature || 36.5}°C</p>
                      <p className="text-[10px] text-slate-400 font-medium mt-0.5">Standard Core</p>
                    </div>

                    <div className="p-3 rounded-2xl bg-ocean-900/80 border border-ocean-700/70">
                      <div className="flex items-center gap-2 text-cyan-300 text-xs font-medium mb-1">
                        <BatteryCharging className="w-3.5 h-3.5" />
                        <span>Wearable Battery</span>
                      </div>
                      <p className="text-2xl font-bold text-white">{connectedDevice?.battery_percentage || 94}%</p>
                      <p className="text-[10px] text-emerald-400 font-medium mt-0.5">14h Remaining</p>
                    </div>
                  </div>

                  <p className="text-[10px] text-center text-slate-400 mt-4 italic">
                    *Illustrative demonstration telemetry. Real sensor readings activate upon verified physical hardware link.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CORE FEATURES SECTION */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-aquatic mb-2">
              Comprehensive Underwater Ecosystem
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-ocean-900 tracking-tight">
              Engineered for Swimmers. Designed for Total Peace of Mind.
            </h3>
            <p className="mt-4 text-base text-slate-600">
              Every millisecond counts underwater. AquaSence blends high-accuracy optical vitals sensing with automated emergency detection and standalone mechanical flotation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-aquatic-light/50 hover:shadow-xl hover:shadow-aquatic/5 transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-aquatic/10 text-aquatic flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Heart className="w-6 h-6 text-rose-500" />
              </div>
              <h4 className="text-xl font-bold text-ocean-900 mb-2">Continuous Heart Rate (BPM)</h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                Optical PPG sensor tuned specifically for dynamic underwater skin contact, detecting tachycardia, bradycardia, and abrupt arrhythmias.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-aquatic-light/50 hover:shadow-xl hover:shadow-aquatic/5 transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 text-cyan-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Activity className="w-6 h-6 text-cyan-600" />
              </div>
              <h4 className="text-xl font-bold text-ocean-900 mb-2">Blood Oxygen (SpO2) Tracking</h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                Dual-wavelength pulse oximetry alerts if oxygen saturation drops below critical safety limits during extended breath-hold or fatigue.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-aquatic-light/50 hover:shadow-xl hover:shadow-aquatic/5 transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Gauge className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="text-xl font-bold text-ocean-900 mb-2">Underwater Depth Sensing</h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                Barometric hydrostatic pressure sensors map diving and swimming depth profiles up to 50 meters with rapid descent hazard alerts.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-aquatic-light/50 hover:shadow-xl hover:shadow-aquatic/5 transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <AlertTriangle className="w-6 h-6 text-amber-600" />
              </div>
              <h4 className="text-xl font-bold text-ocean-900 mb-2">Abnormal Inactivity Detection</h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                6-axis IMU accelerometer and gyroscope monitor arm turnover cadence. Detects prolonged cessation of movement indicative of distress.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-aquatic-light/50 hover:shadow-xl hover:shadow-aquatic/5 transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/10 text-rose-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <LifeBuoy className="w-6 h-6 text-rose-600" />
              </div>
              <h4 className="text-xl font-bold text-ocean-900 mb-2">Emergency Flotation Pack</h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                Integrated miniature CO2 inflatable pouch attached to the band. Manual physical activation pulls the swimmer instantly towards surface air.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-aquatic-light/50 hover:shadow-xl hover:shadow-aquatic/5 transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <BellRing className="w-6 h-6 text-emerald-600" />
              </div>
              <h4 className="text-xl font-bold text-ocean-900 mb-2">Emergency Contact Escalation</h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                Automated SMS, email, and dashboard alert escalation notifying coaches, lifeguards, and family members when thresholds are breached.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section id="how-it-works" className="py-24 bg-ocean-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-xs font-bold uppercase tracking-widest text-aquatic-light mb-2">
              Intuitive 4-Step Architecture
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              From Wrist to Cloud: How AquaSence Protects
            </h3>
            <p className="mt-4 text-base text-slate-300">
              A frictionless workflow built to pair in seconds and deliver uninterrupted supervision throughout your swim.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Step 1 */}
            <div className="relative p-6 rounded-2xl bg-ocean-800/80 border border-ocean-700 flex flex-col items-start">
              <div className="w-10 h-10 rounded-xl bg-aquatic/20 text-aquatic-light font-black text-lg flex items-center justify-center mb-4">
                01
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Wear AquaSence</h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                Slip on the lightweight, ergonomic silicone wristband or titanium ring with dual-sensor seal before entering the water.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative p-6 rounded-2xl bg-ocean-800/80 border border-ocean-700 flex flex-col items-start">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-300 font-black text-lg flex items-center justify-center mb-4">
                02
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Scan Device QR</h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                Scan the laser-etched secure QR code on your wearable or enter the pairing code to link it to your authenticated profile.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative p-6 rounded-2xl bg-ocean-800/80 border border-ocean-700 flex flex-col items-start">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-300 font-black text-lg flex items-center justify-center mb-4">
                03
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Swim & Monitor</h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                Sensors continuously collect vital signs, stroke rhythm, and depth while logging telemetry to your live session analytics.
              </p>
            </div>

            {/* Step 4 */}
            <div className="relative p-6 rounded-2xl bg-ocean-800/80 border border-ocean-700 flex flex-col items-start">
              <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-300 font-black text-lg flex items-center justify-center mb-4">
                04
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Emergency Response</h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                In distress, manual or automated triggers deploy the physical flotation airbag and dispatch emergency contact alerts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EMERGENCY FLOTATION MODULE SPOTLIGHT */}
      <section id="flotation" className="py-24 bg-slate-900 text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Visual Flotation Diagram */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl p-8 bg-gradient-to-br from-ocean-950 to-slate-900 border border-rose-500/30 relative overflow-hidden shadow-2xl">
                <div className="flex items-center justify-between mb-6">
                  <span className="px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-bold uppercase tracking-wider">
                    Physical Life-Saving Technology
                  </span>
                  <span className="text-xs text-slate-400 font-mono">STANDALONE TRIGGER</span>
                </div>

                <div className="my-8 text-center flex flex-col items-center">
                  <div className="w-32 h-32 rounded-full bg-rose-500/10 border-4 border-rose-500 flex items-center justify-center relative shadow-lg shadow-rose-500/20">
                    <LifeBuoy className="w-16 h-16 text-rose-500 animate-pulse" />
                  </div>
                  <h4 className="mt-6 text-2xl font-black text-white">Rapid Deployment Flotation Pack</h4>
                  <p className="mt-2 text-sm text-slate-300 max-w-sm">
                    Pre-charged miniature CO2 canister rapidly inflates high-visibility polyurethane buoyancy bladder in under 1.5 seconds.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-800 text-xs">
                  <div>
                    <span className="text-slate-400">Buoyancy Force:</span>
                    <p className="font-bold text-white text-sm">120 Newtons</p>
                  </div>
                  <div>
                    <span className="text-slate-400">Trigger Mechanism:</span>
                    <p className="font-bold text-white text-sm">Independent Mechanical Pin</p>
                  </div>
                  <div>
                    <span className="text-slate-400">Underwater Independence:</span>
                    <p className="font-bold text-emerald-400 text-sm">100% (No Web Link Required)</p>
                  </div>
                  <div>
                    <span className="text-slate-400">Colorway:</span>
                    <p className="font-bold text-rose-400 text-sm">High-Visibility Maritime Orange</p>
                  </div>
                </div>

                {/* Interactive Prototype Button */}
                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-400">Test Simulator:</span>
                  <button
                    onClick={() => {
                      if (connectedDevice) {
                        triggerFlotation(connectedDevice.id);
                      } else {
                        triggerManualEmergency();
                      }
                    }}
                    className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md transition-colors flex items-center gap-2"
                  >
                    <Flame className="w-3.5 h-3.5" />
                    Simulate Flotation Deployment
                  </button>
                </div>
              </div>
            </div>

            {/* Explanation & Engineering Integrity */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-rose-500/10 text-rose-400 text-xs font-bold uppercase tracking-wider">
                Fail-Safe Life Support Architecture
              </div>
              <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Why Independent Physical Activation is Paramount
              </h3>
              <p className="text-slate-300 text-base leading-relaxed">
                Water attenuates 2.4GHz radio frequencies (Bluetooth, Wi-Fi, and Cellular) within centimeters. Therefore, the AquaSence emergency flotation module is engineered as an <strong>autonomous physical mechanism</strong>.
              </p>
              <ul className="space-y-4 text-sm text-slate-300">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Zero Network Dependency:</strong> Even if internet or smartphone connection is completely lost, pulling the physical release pin deploys immediate mechanical buoyancy.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Surface Elevation:</strong> Sized to lift an adult swimmer's head securely above the waterline while awaiting assistance.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Telemetry Tagging:</strong> Upon surface resurfacing, the device immediately broadcasts deployment timestamp and coordinates to registered emergency contacts.</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* SAFETY & COMPLIANCE SECTION */}
      <section id="safety" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-r from-ocean-950 via-ocean-900 to-ocean-800 text-white shadow-xl relative overflow-hidden">
            <div className="max-w-3xl space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-aquatic-light">
                Safety First Protocol
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                "Your Safety Doesn't Stop at the Surface."
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                AquaSence continuous monitoring serves as a high-technology safety layer for ocean swimmers, triathletes, free divers, and recreational pool enthusiasts. Every profile features configurable alert limits, emergency contact routing, and comprehensive session telemetry history.
              </p>
              
              <div className="pt-4 flex flex-wrap gap-4">
                <Link
                  href="/contacts"
                  className="px-6 py-3 rounded-xl bg-aquatic hover:bg-aquatic-hover text-white font-semibold text-sm transition-all"
                >
                  Manage Emergency Contacts
                </Link>
                <Link
                  href="/settings"
                  className="px-6 py-3 rounded-xl bg-ocean-800 hover:bg-ocean-700 border border-ocean-700 text-slate-200 font-semibold text-sm transition-all"
                >
                  Configure Vital Thresholds
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT US MISSION */}
      <section id="about" className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-xs font-bold uppercase tracking-widest text-aquatic">
            Our Mission
          </h2>
          <blockquote className="text-2xl sm:text-3xl font-extrabold text-ocean-900 tracking-tight leading-snug">
            "To make swimming safer worldwide through intelligent wearable technology, real-time physiological awareness, and connected emergency response."
          </blockquote>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Founded by aquatic athletes, hardware engineers, and safety specialists, AquaSence is architected to eliminate silent underwater distress and empower swimmers of all skill levels to explore the water with confidence.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
