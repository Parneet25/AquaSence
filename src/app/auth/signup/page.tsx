'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AquaSenceLogo } from '@/components/AquaSenceLogo';
import { useApp } from '@/context/AppContext';
import { User, Mail, Lock, ShieldCheck, Heart, ArrowRight, CheckSquare, Square } from 'lucide-react';

export default function SignUpPage() {
  const router = useRouter();
  const { login, updateProfile, addEmergencyContact } = useApp();

  const [step, setStep] = useState<1 | 2>(1);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [units, setUnits] = useState<'metric' | 'imperial'>('metric');
  
  // Safety & Emergency details
  const [emergencyName, setEmergencyName] = useState('');
  const [emergencyPhone, setEmergencyPhone] = useState('');
  const [emergencyRel, setEmergencyRel] = useState('');
  const [consentHealth, setConsentHealth] = useState(true);
  const [consentEmergency, setConsentEmergency] = useState(true);

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) return;
    setStep(2);
  };

  const handleCompleteRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consentHealth || !consentEmergency) {
      alert('Explicit consent for health telemetry and emergency dispatch is required for the safety platform.');
      return;
    }

    await login(email);
    updateProfile({
      full_name: fullName,
      preferred_units: units,
      is_onboarded: true,
      health_data_consent: consentHealth,
      emergency_sharing_consent: consentEmergency,
    });

    if (emergencyName && emergencyPhone) {
      addEmergencyContact({
        contact_name: emergencyName,
        phone_number: emergencyPhone,
        email: 'contact@emergency.com',
        relationship: emergencyRel || 'Primary Contact',
        priority_order: 1,
        is_verified: true,
      });
    }

    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-ocean-950 via-ocean-900 to-ocean-800 flex flex-col justify-center py-12 sm:px-6 lg:px-8 text-white relative overflow-hidden">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center relative z-10">
        <Link href="/" className="inline-block mb-4">
          <AquaSenceLogo variant="light" size="lg" />
        </Link>
        <h2 className="text-3xl font-extrabold tracking-tight text-white">
          {step === 1 ? 'Create Swimmer Profile' : 'Safety Onboarding & Consent'}
        </h2>
        <p className="mt-1 text-xs text-slate-300">
          Step {step} of 2 • Secure Health & Safety Registry
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-lg relative z-10 px-4">
        <div className="bg-ocean-900/90 py-8 px-6 shadow-2xl rounded-3xl border border-cyan-500/20 backdrop-blur-xl sm:px-10">
          
          {step === 1 ? (
            <form onSubmit={handleNextStep} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Full Name
                </label>
                <div className="relative rounded-xl shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <User className="h-4 w-4" />
                  </div>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2.5 bg-ocean-950/80 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-aquatic-light text-sm"
                    placeholder="e.g. Jordan Smith"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Email Address
                </label>
                <div className="relative rounded-xl shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Mail className="h-4 w-4" />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2.5 bg-ocean-950/80 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-aquatic-light text-sm"
                    placeholder="jordan@domain.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Password
                </label>
                <div className="relative rounded-xl shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Lock className="h-4 w-4" />
                  </div>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2.5 bg-ocean-950/80 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-aquatic-light text-sm"
                    placeholder="At least 8 characters"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Measurement System
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setUnits('metric')}
                    className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-all ${
                      units === 'metric'
                        ? 'border-cyan-400 bg-cyan-950/60 text-cyan-300'
                        : 'border-slate-700 bg-ocean-950/50 text-slate-400'
                    }`}
                  >
                    Metric (m, °C)
                  </button>
                  <button
                    type="button"
                    onClick={() => setUnits('imperial')}
                    className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-all ${
                      units === 'imperial'
                        ? 'border-cyan-400 bg-cyan-950/60 text-cyan-300'
                        : 'border-slate-700 bg-ocean-950/50 text-slate-400'
                    }`}
                  >
                    Imperial (ft, °F)
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-4 flex items-center justify-center gap-2 py-3 px-4 rounded-xl shadow-lg bg-gradient-to-r from-aquatic to-cyan-500 hover:from-aquatic-hover hover:to-cyan-400 font-bold text-sm text-white transition-all"
              >
                <span>Continue to Safety Setup</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleCompleteRegistration} className="space-y-4">
              <div className="p-3 rounded-xl bg-cyan-950/50 border border-cyan-800 text-xs text-cyan-200">
                Configure at least one designated emergency contact to receive live notifications if abnormal vitals or drowning risk triggers are recorded.
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Emergency Contact Name
                </label>
                <input
                  type="text"
                  required
                  value={emergencyName}
                  onChange={(e) => setEmergencyName(e.target.value)}
                  className="block w-full px-3 py-2 bg-ocean-950/80 border border-slate-700 rounded-xl text-white text-sm"
                  placeholder="e.g. Maya Lin (Spouse / Guardian)"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Contact Phone
                  </label>
                  <input
                    type="tel"
                    required
                    value={emergencyPhone}
                    onChange={(e) => setEmergencyPhone(e.target.value)}
                    className="block w-full px-3 py-2 bg-ocean-950/80 border border-slate-700 rounded-xl text-white text-sm"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Relationship
                  </label>
                  <input
                    type="text"
                    value={emergencyRel}
                    onChange={(e) => setEmergencyRel(e.target.value)}
                    className="block w-full px-3 py-2 bg-ocean-950/80 border border-slate-700 rounded-xl text-white text-sm"
                    placeholder="Coach / Family"
                  />
                </div>
              </div>

              {/* Explicit Consent Checkboxes */}
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <label className="flex items-start gap-2.5 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentHealth}
                    onChange={(e) => setConsentHealth(e.target.checked)}
                    className="mt-0.5 rounded border-slate-700 text-aquatic focus:ring-cyan-400"
                  />
                  <span>
                    I give explicit consent to store and process health and biometric telemetry (Heart Rate, SpO2, depth) for swim monitoring.
                  </span>
                </label>

                <label className="flex items-start gap-2.5 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentEmergency}
                    onChange={(e) => setConsentEmergency(e.target.checked)}
                    className="mt-0.5 rounded border-slate-700 text-aquatic focus:ring-cyan-400"
                  />
                  <span>
                    I authorize AquaSence to transmit emergency SMS/notifications and last-known depth coordinates to my emergency contacts upon critical alerts.
                  </span>
                </label>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-1/3 py-2.5 px-3 rounded-xl bg-ocean-950 border border-slate-700 text-xs font-semibold text-slate-300 hover:text-white"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="w-2/3 py-2.5 px-4 rounded-xl shadow-lg bg-gradient-to-r from-aquatic to-cyan-500 font-bold text-sm text-white"
                >
                  Finish Onboarding
                </button>
              </div>
            </form>
          )}

          <div className="pt-4 text-center text-xs text-slate-400">
            Already have an account?{' '}
            <Link href="/auth/signin" className="font-semibold text-aquatic-light hover:underline">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
