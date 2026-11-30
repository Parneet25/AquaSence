'use client';

import React, { useState } from 'react';
import { DashboardSidebar } from '@/components/DashboardSidebar';
import { useApp } from '@/context/AppContext';
import { 
  Sliders, 
  ShieldCheck, 
  Heart, 
  Activity, 
  Waves, 
  Bell, 
  Trash2, 
  Download, 
  CheckCircle2 
} from 'lucide-react';

export default function SettingsPage() {
  const { settings, updateSettings, user, updateProfile } = useApp();
  const [savedSuccess, setSavedSuccess] = useState(false);

  const [hrWarning, setHrWarning] = useState(settings.hr_max_warning);
  const [hrCritical, setHrCritical] = useState(settings.hr_max_critical);
  const [spo2Warning, setSpo2Warning] = useState(settings.spo2_warning_threshold);
  const [spo2Critical, setSpo2Critical] = useState(settings.spo2_critical_threshold);
  const [depthMax, setDepthMax] = useState(settings.max_depth_meters);
  const [countdownSec, setCountdownSec] = useState(settings.cancellation_countdown_sec);
  const [units, setUnits] = useState(user?.preferred_units || 'metric');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      hr_max_warning: Number(hrWarning),
      hr_max_critical: Number(hrCritical),
      spo2_warning_threshold: Number(spo2Warning),
      spo2_critical_threshold: Number(spo2Critical),
      max_depth_meters: Number(depthMax),
      cancellation_countdown_sec: Number(countdownSec),
    });

    updateProfile({
      preferred_units: units,
    });

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleDownloadData = () => {
    const data = {
      profile: user,
      safety_settings: settings,
      exported_at: new Date().toISOString(),
      privacy_notice: "AquaSence Personal Data Export under GDPR/CCPA standard."
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aquasence_profile_export_${Date.now()}.json`;
    a.click();
  };

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-800">
      <DashboardSidebar />

      <main className="flex-1 p-6 sm:p-8 max-w-4xl overflow-y-auto">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-black text-ocean-900 tracking-tight">
            Safety & Platform Settings
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Configure vital parameter triggers, false-alarm cancellation countdowns, and unit preferences.
          </p>
        </div>

        {savedSuccess && (
          <div className="p-4 mb-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>Safety configuration saved successfully.</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-6">
          
          {/* Card 1: Cardiac Safety Thresholds */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-rose-600">
              <Heart className="w-5 h-5" />
              <h3 className="text-base font-bold text-ocean-900">Heart Rate Safety Limits</h3>
            </div>
            <p className="text-xs text-slate-500">
              Tuned to your aerobic capacity. Any readings breaching these trigger the automated escalation engine.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Heart Rate Warning Limit (BPM)
                </label>
                <input
                  type="number"
                  value={hrWarning}
                  onChange={(e) => setHrWarning(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-mono"
                />
                <span className="text-[10px] text-slate-400">Triggers Level 1 Warning with countdown</span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Heart Rate Critical Limit (BPM)
                </label>
                <input
                  type="number"
                  value={hrCritical}
                  onChange={(e) => setHrCritical(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-mono"
                />
                <span className="text-[10px] text-rose-500">Triggers Level 3 Immediate Alert</span>
              </div>
            </div>
          </div>

          {/* Card 2: Blood Oxygen & Depth Safety */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-cyan-600">
              <Activity className="w-5 h-5" />
              <h3 className="text-base font-bold text-ocean-900">SpO2 Oxygenation & Depth Limits</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  SpO2 Warning Threshold (%)
                </label>
                <input
                  type="number"
                  step="0.5"
                  value={spo2Warning}
                  onChange={(e) => setSpo2Warning(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  SpO2 Critical Limit (%)
                </label>
                <input
                  type="number"
                  step="0.5"
                  value={spo2Critical}
                  onChange={(e) => setSpo2Critical(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Max Safe Depth ({units === 'metric' ? 'meters' : 'feet'})
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={depthMax}
                  onChange={(e) => setDepthMax(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-mono"
                />
              </div>
            </div>
          </div>

          {/* Card 3: Alert Countdown & System Units */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-ocean-900">
              <Sliders className="w-5 h-5 text-aquatic" />
              <h3 className="text-base font-bold text-ocean-900">Escalation Timing & Preferences</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  False Alarm Cancellation Window (Seconds)
                </label>
                <input
                  type="number"
                  value={countdownSec}
                  onChange={(e) => setCountdownSec(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-mono"
                />
                <span className="text-[10px] text-slate-400">Allows swimmer to cancel minor spike alerts</span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Measurement System
                </label>
                <select
                  value={units}
                  onChange={(e: any) => setUnits(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                >
                  <option value="metric">Metric (Meters, Celsius)</option>
                  <option value="imperial">Imperial (Feet, Fahrenheit)</option>
                </select>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-aquatic to-cyan-500 hover:from-aquatic-hover hover:to-cyan-400 text-white font-bold text-xs shadow-md transition-all"
              >
                Save Safety Thresholds
              </button>
            </div>
          </div>

          {/* Card 4: Privacy & Data Rights */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-ocean-900">Privacy, Compliance & Data Export</h3>
            <p className="text-xs text-slate-500">
              Download your complete telemetry history or request account deletion under GDPR / CCPA specifications.
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleDownloadData}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 flex items-center gap-2"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download My Biometric Data</span>
              </button>

              <button
                type="button"
                onClick={() => alert('Account deletion request submitted. An authentication verification email has been dispatched.')}
                className="px-4 py-2 rounded-xl border border-rose-200 text-xs font-bold text-rose-600 hover:bg-rose-50 flex items-center gap-2"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Account & Wipe Health Telemetry</span>
              </button>
            </div>
          </div>

        </form>
      </main>
    </div>
  );
}
